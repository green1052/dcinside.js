import {describe, expect, test} from "bun:test";
import {ApiError, AuthExpiredError, DCInside, OtpRequiredError} from "../src";
import {createCheckinRequest, parseCheckinResponse} from "../src/auth/checkin";
import {anonymous, at, failure, json, loggedIn, makeClient, only, withRenewal} from "./helpers";

const ok = () => json({result: true});

/** protobuf fixed64 필드(필드 번호 `field`, 값 `value`)입니다. */
const fixed64 = (field: number, value: bigint) => {
    const bytes = new Uint8Array(9);
    bytes[0] = (field << 3) | 1;
    new DataView(bytes.buffer).setBigUint64(1, value, true);
    return bytes;
};

describe("Auth.login", () => {
    test("posts login_normal with client_token and stores the session", async () => {
        const {dc, requests} = makeClient(() => json({result: true, user_id: "uid", user_no: "1", name: "닉"}));
        const session = await dc.login("id", "pw");
        const req = only(requests);

        expect(req.url.toString()).toBe("https://msign.dcinside.com/api/login");
        expect(req.fields).toEqual({user_id: "id", user_pw: "pw", mode: "login_normal", client_token: "fcm-token"});
        expect(session.userId).toBe("uid");
        expect(dc.session).toBe(session);
    });

    test("asks for OTP and sends it on retry", async () => {
        const {dc, requests} = makeClient((_, i) => json(i === 0 ? {result: false, is_otp: "1", cause: "OTP 인증이 필요합니다"} : {result: true, user_id: "u"}));
        await expect(dc.login("id", "pw")).rejects.toBeInstanceOf(OtpRequiredError);
        await dc.login("id", "pw", {otp: "123456"});
        expect(at(requests, 1).fields).toMatchObject({otp_num: "123456", auth_mode: "otp"});
    });

    test("other failures are ApiError with the server cause", async () => {
        const {dc} = makeClient(() => json({result: false, cause: "비밀번호가 틀렸습니다"}));
        const error = await failure(dc.login("id", "pw"));
        expect(error).toBeInstanceOf(ApiError);
        expect(error.cause).toBe("비밀번호가 틀렸습니다");
    });
});

describe("Auth.appId", () => {
    test("issues client_token and app_id with independent steps in parallel", async () => {
        const started: string[] = [];
        let verify: FormData | undefined;
        const fetchMock = (async (input: string | URL, init: RequestInit = {}) => {
            const url = new URL(String(input));
            started.push(url.hostname + url.pathname);
            await Bun.sleep(5);
            if (url.pathname === "/checkin") return new Response(new Uint8Array([...fixed64(7, 11n), ...fixed64(8, 22n)]));
            if (url.hostname.startsWith("firebaseinstallations")) return json({fid: "fid", refreshToken: "rt", authToken: {token: "fis"}});
            if (url.pathname === "/c2dm/register3") return new Response("token=FCM");
            if (url.pathname === "/auth/mobile_app_verification") {
                verify = init.body as FormData;
                return json({app_id: "NEW"});
            }
            return json({date: "20261007"});
        }) as typeof fetch;

        const dc = new DCInside({http: {fetch: fetchMock}});
        dc.auth.appIdSettleMs = 0;
        expect(await dc.auth.appId()).toBe("NEW");

        // checkin, Firebase Installation, app_check는 동시에 시작하고 GCM 등록이 그 뒤입니다.
        expect(new Set(started.slice(0, 3))).toEqual(new Set([
            "android.clients.google.com/checkin",
            "firebaseinstallations.googleapis.com/v1/projects/dcinside-b3f40/installations",
            "json2.dcinside.com/json0/app_check_A_rina_one_new.php"
        ]));
        expect(started[3]).toBe("android.apis.google.com/c2dm/register3");
        expect(verify?.get("client_token")).toBe("FCM");
        expect(dc.auth.exportCredentials()).toMatchObject({androidId: "11", securityToken: "22", clientToken: "FCM", appId: "NEW"});
    });

    test("reuses a fresh app_id and re-issues one older than 11h", async () => {
        const {dc, requests} = makeClient(withRenewal(() => json({})));
        await Promise.all([dc.auth.appId(), dc.auth.appId()]);
        expect(requests.length).toBe(0);

        const saved = dc.auth.exportCredentials()!;
        dc.auth.importCredentials({...saved, appIdIssuedAt: Date.now() - 12 * 60 * 60 * 1000});
        expect(await dc.auth.appId()).toBe("NEW");
        expect(requests.map((r) => r.url.pathname)).toEqual(["/json0/app_check_A_rina_one_new.php", "/auth/mobile_app_verification"]);
    });
});

describe("DCInside session", () => {
    test("useAnonymous/logout switch the session without a request", async () => {
        const {dc, requests} = makeClient(ok);
        dc.useAnonymous("ㅇㅇ", "1234");
        expect(dc.session).toEqual({type: "anonymous", nickname: "ㅇㅇ", password: "1234"});
        dc.logout();
        expect(dc.session).toBeNull();
        expect(requests.length).toBe(0);
    });

    test("a failed login_quick falls back to login_normal", async () => {
        const {dc, requests} = makeClient((req) => {
            if (req.url.pathname === "/api/login") return json(req.fields["mode"] === "login_normal" ? {result: true, user_id: "myid"} : {result: false});
            return json(requests.length === 1 ? {result: false, cause: "certification_login"} : {result: true});
        }, loggedIn);
        await dc.http.post("https://app.dcinside.com/api/x");
        expect(requests.filter((r) => r.url.pathname === "/api/login").map((r) => r.fields["mode"])).toEqual(["login_quick", "login_normal"]);
    });

    test("anonymous sessions cannot re-login", async () => {
        const {dc} = makeClient(() => json({result: false, cause: "certification_login"}), anonymous);
        await expect(dc.http.post("https://app.dcinside.com/api/x")).rejects.toBeInstanceOf(AuthExpiredError);
    });
});

describe("checkin protobuf", () => {
    test("request is non-empty and response parses fixed64 fields 7/8", () => {
        expect(createCheckinRequest().length).toBeGreaterThan(50);
        const response = new Uint8Array([...fixed64(7, 1234567890123n), ...fixed64(8, 987654321n)]);
        expect(parseCheckinResponse(response)).toEqual({androidId: 1234567890123n, securityToken: 987654321n});
    });
});
