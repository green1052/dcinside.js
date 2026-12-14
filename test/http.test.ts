import {describe, expect, test} from "bun:test";
import {APP, ApiError, AuthExpiredError, CaptchaRequiredError, HTTPError} from "../src";
import {at, failure, json, loggedIn, makeClient, only, requestLine, withRenewal, type Captured} from "./helpers";

const ok = () => json({result: true});
const APP_X = "https://app.dcinside.com/api/x";
const contentType = (r: Captured) => r.raw.headers.get("content-type")!.split(";")[0];

describe("Http", () => {
    test("sends the app's User-Agent and Referer", async () => {
        const {dc, requests} = makeClient(ok);
        await dc.http.get(APP_X);
        const req = only(requests);
        expect(req.raw.headers.get("user-agent")).toBe(APP.userAgent);
        expect(req.raw.headers.get("referer")).toBe(APP.referer);
    });

    test("wraps only the app's redirected GET paths in redirect.php", async () => {
        const {dc, requests} = makeClient(ok);
        await dc.http.get("https://app.dcinside.com/api/comment_new.php", {id: "a"});
        await dc.http.get("https://app.dcinside.com/api/chk_upload_restriction", {id: "a"});
        const wrapped = at(requests, 0);
        const plain = at(requests, 1);

        const hash = new URL(wrapped.raw.url).searchParams.get("hash")!;
        expect(wrapped.url.pathname).toBe("/api/comment_new.php");
        expect(Buffer.from(hash, "base64").toString()).toBe("https://app.dcinside.com/api/comment_new.php?id=a&app_id=APP");
        expect(plain.raw.url).toBe("https://app.dcinside.com/api/chk_upload_restriction?id=a&app_id=APP");
    });

    test("adds app_id on app/upload/mobile hosts and encodes POST like the app", async () => {
        const {dc, requests} = makeClient(ok);
        await dc.http.post(APP_X, {a: 1, b: true, c: false, skip: undefined});
        await dc.http.post(APP_X, {file: new Blob(["x"])});
        await dc.http.post("https://upload.dcinside.com/_app_write_api.php", {a: "1"});
        await dc.http.post("https://m.dcinside.com/management/x", {a: "1"});
        await dc.http.post("https://json2.dcinside.com/json1/x.php", {a: "1"});

        expect(requests.map((r) => [contentType(r), r.fields])).toEqual([
            ["application/x-www-form-urlencoded", {a: "1", b: "1", c: "0", app_id: "APP"}],
            ["multipart/form-data", {app_id: "APP"}],
            ["multipart/form-data", {a: "1", app_id: "APP"}],
            ["application/x-www-form-urlencoded", {a: "1", app_id: "APP"}],
            ["application/x-www-form-urlencoded", {a: "1"}]
        ]);
        expect(Object.keys(at(requests, 1).files)).toEqual(["file"]);
    });

    test("refreshes app_id and retries once on cause=certification", async () => {
        let expired = true;
        const {dc, requests} = makeClient(withRenewal(() => {
            const body = expired ? {result: false, cause: "certification"} : {result: true};
            expired = false;
            return json(body);
        }));
        expect(await dc.http.post(APP_X)).toEqual({result: true});

        expect(requests.map((r) => r.url.pathname)).toEqual([
            "/api/x", "/json0/app_check_A_rina_one_new.php", "/auth/mobile_app_verification", "/api/x"
        ]);
        expect(requests.filter((r) => r.url.pathname === "/api/x").map((r) => r.fields["app_id"])).toEqual(["APP", "NEW"]);
        expect(at(requests, 2).fields).toMatchObject({
            value_token: new Bun.CryptoHasher("sha256").update("dcArdchk_20260101").digest("hex"),
            pkg: APP.package, signature: APP.signature, vCode: APP.versionCode, vName: APP.versionName, client_token: "fcm-token"
        });
    });

    test("a just-issued app_id waits out the settle window instead of being re-issued", async () => {
        const {dc, requests} = makeClient((_, i) => json(i === 0 ? {result: false, cause: "certification"} : {result: true}));
        dc.auth.appIdSettleMs = 60; // makeClient의 app_id는 방금 발급된 것으로 들어갑니다.

        const started = Date.now();
        await dc.http.post(APP_X);

        expect(Date.now() - started).toBeGreaterThanOrEqual(40);
        expect(requests.map((r) => r.fields["app_id"])).toEqual(["APP", "APP"]);
        expect(requests.some((r) => r.url.pathname === "/auth/mobile_app_verification")).toBe(false);
    });

    test("treats refresh_join like an expired app_id", async () => {
        let expired = true;
        const {dc, requests} = makeClient(withRenewal(() => {
            const body = expired ? [{result: false, refresh_join: true}] : [{result: true}];
            expired = false;
            return json(body);
        }));
        await dc.http.get("https://app.dcinside.com/api/gall_list_new.php", {id: "x"});
        expect(at(requests, requests.length - 1).fields["app_id"]).toBe("NEW");
    });

    test("gives up with AuthExpiredError when the retry expires too", async () => {
        const {dc, requests} = makeClient(withRenewal(() => json({result: false, cause: "certification"})));
        await expect(dc.http.post(APP_X)).rejects.toBeInstanceOf(AuthExpiredError);
        expect(requests.filter((r) => r.url.pathname === "/api/x").length).toBe(2);
    });

    test("re-logs in on certification_login and sends the request again", async () => {
        let expired = true;
        const {dc, requests} = makeClient((req) => {
            if (req.url.pathname === "/api/login") return json({result: true, user_id: "myid"});
            const body = expired ? {result: false, cause: "certification_login"} : {result: true};
            expired = false;
            return json(body);
        }, loggedIn);
        await dc.http.post(APP_X);
        expect(requests.map(requestLine)).toEqual([
            "POST app.dcinside.com/api/x", "POST msign.dcinside.com/api/login", "POST app.dcinside.com/api/x"
        ]);
    });

    test("a failed re-login surfaces as AuthExpiredError, not the login error", async () => {
        const {dc} = makeClient((req) => json(req.url.pathname === "/api/login"
            ? {result: false, cause: "비밀번호가 일치하지 않습니다"}
            : {result: false, cause: "certification_login"}), loggedIn);
        await expect(dc.http.post(APP_X)).rejects.toBeInstanceOf(AuthExpiredError);
    });

    test("concurrent certification_login responses share one re-login", async () => {
        let expired = 2;
        const {dc, requests} = makeClient(async (req) => {
            if (req.url.pathname === "/api/login") {
                await Bun.sleep(10);
                return json({result: true, user_id: "myid"});
            }
            return json(expired-- > 0 ? {result: false, cause: "certification_login"} : {result: true});
        }, loggedIn);
        await Promise.all([dc.http.post("https://app.dcinside.com/api/a"), dc.http.post("https://app.dcinside.com/api/b")]);
        expect(requests.filter((r) => r.url.pathname === "/api/login").length).toBe(1);
    });

    test("maps result=false to ApiError and captcha causes to CaptchaRequiredError", async () => {
        const {dc} = makeClient((req) => json(req.url.pathname === "/a"
            ? {result: false, cause: "삭제된 글"}
            : [{result: "false", cause: "자동입력 방지코드를 입력해주세요"}]));
        const error = await failure(dc.http.post("https://app.dcinside.com/a"));
        expect(error).toBeInstanceOf(ApiError);
        expect(error.cause).toBe("삭제된 글");
        expect(await dc.http.post("https://app.dcinside.com/a", {}, {raw: true})).toEqual({result: false, cause: "삭제된 글"});
        await expect(dc.http.post("https://app.dcinside.com/b")).rejects.toBeInstanceOf(CaptchaRequiredError);
    });

    test("parses JSONP bodies, unwraps arrays, and keeps lists when asked", async () => {
        const {dc} = makeClient(() => new Response('([{"name":"a"},{"name":"b"}])'));
        expect(await dc.http.get("https://json2.dcinside.com/x")).toEqual({name: "a"});
        expect(await dc.http.get<unknown>("https://json2.dcinside.com/x", {}, {list: true})).toEqual([{name: "a"}, {name: "b"}]);
    });

    test("throws HTTPError for non-JSON error bodies", async () => {
        const {dc} = makeClient(() => new Response("oops", {status: 502}));
        await expect(dc.http.get(APP_X)).rejects.toBeInstanceOf(HTTPError);
    });
});
