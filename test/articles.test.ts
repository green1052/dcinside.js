import {describe, expect, test} from "bun:test";
import {CaptchaRequiredError, SessionRequiredError} from "../src";
import {anonymous, at, json, loggedIn, makeClient, only, requestLine} from "./helpers";

/** 앱처럼 URL 폼 인코딩(`+`는 공백)된 값을 되돌립니다. */
const decode = (value: string) => decodeURIComponent(value.replace(/\+/g, " "));
const ok = () => json({result: true});

const listPage = (first?: number) => json(first ? {gall_list: [{no: first}]} : {gall_list: []});

describe("ArticleApi", () => {
    test("list wraps the redirected URL and keeps search/filter params", async () => {
        const {dc, requests} = makeClient(() => listPage(), loggedIn);
        await dc.articles.list({gallery: "g", search: {keyword: "b u"}, filter: "recommend", headId: 3});
        const req = only(requests);
        expect(req.raw.url).toStartWith("https://app.dcinside.com/api/redirect.php?hash=");
        expect(req.fields).toEqual({id: "g", page: "1", s_type: "subject_m", serVal: "b u", confirm_id: "myid", headid: "3", recommend: "1", app_id: "APP"});
    });

    test("pages stops on an empty page or a repeated page", async () => {
        const {dc, requests} = makeClient((_, i) => listPage([10, 9, 9][i]), loggedIn);
        expect(await Array.fromAsync(dc.articles.pages({gallery: "g"}))).toHaveLength(2);
        expect(requests.map((r) => r.fields["page"])).toEqual(["1", "2", "3"]);

        const {dc: empty, requests: seen} = makeClient((_, i) => listPage(i === 0 ? 10 : undefined), loggedIn);
        expect(await Array.fromAsync(empty.articles.pages({gallery: "g"}))).toHaveLength(1);
        expect(seen.map((r) => r.fields["page"])).toEqual(["1", "2"]);
    });

    test("write encodes text and places images/dccons like the app", async () => {
        const {dc, requests} = makeClient(ok, anonymous);
        await dc.articles.write({
            gallery: "g",
            subject: "제 목 & 특수",
            content: ["첫 줄\n둘째 & 줄", {type: "image", file: new Blob(["img"])}, {type: "dccon", tag: "dcon", packageIdx: 9, detailIdx: 5}]
        });
        const req = only(requests);
        const {fields, files} = req;
        expect(requestLine(req)).toBe("POST upload.dcinside.com/_app_write_api.php");
        expect(decode(fields["subject"]!)).toBe("제 목 & 특수");
        expect(decode(fields["name"]!)).toBe("ㅇㅇ");
        expect(fields).toMatchObject({id: "g", mode: "write", password: "1234", client_token: "fcm-token", app_id: "APP", is_quick: "0", write_movie: "0", secret_use: "0", use_gall_nickname: "0"});
        expect(decode(fields["memo_block[0]"]!)).toBe("<div>첫 줄<br>둘째 &amp; 줄</div>");
        expect(fields["memo_block[1]"]).toBe("Dc_App_Img_0");
        expect(files["upload[0]"]!.size).toBe(3);
        expect(fields["memo_block[2]"]).toBe("dcon");
        expect(fields["detail_idx[2]"]).toBe("9|dccon|5");
    });

    test("write in modify mode sends the article number and files to delete", async () => {
        const {dc, requests} = makeClient(ok, loggedIn);
        await dc.articles.write({gallery: "g", subject: "s", content: ["본문"], articleNo: 3, deleteFiles: ["7"]});
        const {fields} = only(requests);
        expect(fields).toMatchObject({mode: "modify", no: "3", user_id: "myid", "file_del_img[0]": "7"});
        expect(fields["write_movie"]).toBeUndefined();
        expect(fields["name"]).toBeUndefined();
    });

    test("delete uses the anonymous password", async () => {
        const {dc, requests} = makeClient(ok, anonymous);
        await dc.articles.delete("g", 3);
        expect(only(requests).fields).toMatchObject({mode: "board_del2", id: "g", no: "3", write_pw: "1234", client_token: "fcm-token"});
    });

    test("writing needs a session", async () => {
        const {dc, requests} = makeClient(ok);
        await expect(dc.articles.delete("g", 3)).rejects.toBeInstanceOf(SessionRequiredError);
        expect(requests).toHaveLength(0);
    });

    test("upvote asks for the captcha, then sends the answer", async () => {
        const {dc, requests} = makeClient((_, i) => i === 0 ? json({result: false, cause: "자동입력 방지코드를 입력하세요."}) : ok(), loggedIn);
        await expect(dc.articles.upvote("g", 3)).rejects.toBeInstanceOf(CaptchaRequiredError);
        await dc.articles.upvote("g", 3, {key: "rand", code: "1234"});
        expect(requests).toHaveLength(2);
        expect(at(requests, 1).fields).toMatchObject({rand_code: "rand", captcha_code: "1234", confirm_id: "myid"});
    });

    test("reportUrl is the app's report page with session params", async () => {
        const {dc} = makeClient(ok, loggedIn);
        const url = new URL(await dc.articles.reportUrl("g", 3));
        expect(`${url.origin}${url.pathname}`).toBe("https://m.dcinside.com/api/report.php");
        expect(Object.fromEntries(url.searchParams)).toEqual({app_id: "APP", confirm_id: "myid", id: "g", no: "3"});
    });
});
