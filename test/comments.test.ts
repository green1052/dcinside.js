import {describe, expect, test} from "bun:test";
import {DCInsideError} from "../src";
import {anonymous, at, json, loggedIn, makeClient, only, requestLine} from "./helpers";

const ok = () => json({result: true});

describe("CommentApi", () => {
    test("list omits style when sorted and can jump to a comment's page", async () => {
        const {dc, requests} = makeClient(ok, loggedIn);
        await dc.comments.list("g", 3, {sort: "reply", commentNo: 9});
        const {fields} = only(requests);
        expect(fields).toMatchObject({csort: "reply", comment_no: "9", re_page: "1", user_id: "myid"});
        expect(fields["style"]).toBeUndefined();
    });

    test("pages stops at total_page or at an empty page", async () => {
        const {dc, requests} = makeClient(() => json({comment_list: [{comment_no: 1}], total_page: 2}), loggedIn);
        expect(await Array.fromAsync(dc.comments.pages("g", 3))).toHaveLength(2);
        expect(requests.map((r) => r.fields["re_page"])).toEqual(["1", "2"]);

        const {dc: empty, requests: seen} = makeClient(() => json({comment_list: [], total_page: 9}), loggedIn);
        expect(await Array.fromAsync(empty.comments.pages("g", 3))).toHaveLength(0);
        expect(seen).toHaveLength(1);
    });

    test("anonymous write sends nickname/password instead of user_id", async () => {
        const {dc, requests} = makeClient(ok, anonymous);
        await dc.comments.write("g", 3, "안녕", {bigDccon: true});
        const req = only(requests);
        expect(requestLine(req)).toBe("POST app.dcinside.com/api/comment_ok.php");
        expect(req.fields).toMatchObject({id: "g", no: "3", mode: "com_write", comment_memo: "안녕", comment_nick: "ㅇㅇ", comment_pw: "1234", best_chk: "N", best_comno: "0", use_gall_nickname: "0", use_bigdccon: "1", client_token: "fcm-token"});
        expect(req.fields["user_id"]).toBeUndefined();
    });

    test("reply and mention target the parent comment", async () => {
        const {dc, requests} = makeClient(ok, loggedIn);
        const parent = {comment_no: 9, user_id: "writer"};
        await dc.comments.reply("g", 3, parent, "답글");
        await dc.comments.reply("g", 3, parent, "멘션", {mention: true});
        expect(requests.map((r) => r.fields["mode"])).toEqual(["com_reple", "com_mention"]);
        expect(at(requests, 0).fields).toMatchObject({reple_id: "writer", comment_no: "9", user_id: "myid"});
    });

    test("dccons become the memo joined with detail indexes", async () => {
        const {dc, requests} = makeClient(ok, loggedIn);
        await dc.comments.write("g", 3, {dccons: [{tag: "<a>", detailIdx: 1}, {tag: "<b>", detailIdx: 2}]});
        await dc.comments.write("g", 3, {dccons: [{tag: "<a>", detailIdx: 1}]});
        expect(at(requests, 0).fields).toMatchObject({comment_memo: "<a><b>", "detail_idx[0]": "1", "detail_idx[1]": "2"});
        expect(at(requests, 1).fields).toMatchObject({comment_memo: "<a>", detail_idx: "1"});

        const {dc: empty, requests: seen} = makeClient(ok, loggedIn);
        await expect(empty.comments.write("g", 3, {dccons: []})).rejects.toBeInstanceOf(DCInsideError);
        expect(seen).toHaveLength(0);
    });

    test("delete uses the anonymous password", async () => {
        const {dc, requests} = makeClient(ok, anonymous);
        await dc.comments.delete("g", 3, 9);
        const req = only(requests);
        expect(requestLine(req)).toBe("POST app.dcinside.com/api/comment_del.php");
        expect(req.fields).toMatchObject({mode: "comment_del", comment_pw: "1234", comment_no: "9"});
    });

    test("modify loads the original first, then sends com_modify without reple_id", async () => {
        const {dc, requests} = makeClient((_, i) => i === 0 ? json({result: true, memo: "원문", modify_remain: "2"}) : ok(), loggedIn);
        expect(await dc.comments.modifyInfo("g", 3, 9)).toEqual({result: true, memo: "원문", modify_remain: 2});
        await dc.comments.modify("g", 3, 9, "수정");
        expect(requests.map(requestLine)).toEqual(["POST app.dcinside.com/api/comment_modify", "POST app.dcinside.com/api/comment_ok.php"]);
        expect(at(requests, 0).fields).toMatchObject({id: "g", no: "3", comment_no: "9", user_id: "myid"});
        const {fields} = at(requests, 1);
        expect(fields).toMatchObject({mode: "com_modify", comment_no: "9", comment_memo: "수정"});
        expect(fields["reple_id"]).toBeUndefined();
    });
});
