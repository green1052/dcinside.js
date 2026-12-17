import {describe, expect, test} from "bun:test";
import {SessionRequiredError} from "../src";
import {json, loggedIn, makeClient} from "./helpers";

describe("ManagementApi", () => {
    test("web page urls carry the session like the app", async () => {
        const {dc} = makeClient(() => json({}), loggedIn);
        const person = new URL(await dc.gallery("pr$x").management.settingsUrl());
        const main = new URL(await dc.gallery("programming").management.settingsUrl({main: true}));
        const block = new URL(await dc.gallery("g").management.blockUserUrl(3, 9));

        expect(`${person.origin}${person.pathname}`).toBe("https://m.dcinside.com/management/person/main/x");
        expect(`${main.origin}${main.pathname}`).toBe("https://gall.dcinside.com/management/mobile");
        expect(`${block.origin}${block.pathname}`).toBe("https://m.dcinside.com/api/minor_avoid");
        expect(Object.fromEntries(person.searchParams)).toEqual({app_id: "APP", confirm_id: "myid"});
        expect(Object.fromEntries(main.searchParams)).toEqual({app_id: "APP", confirm_id: "myid", id: "programming"});
        expect(Object.fromEntries(block.searchParams)).toEqual({app_id: "APP", confirm_id: "myid", id: "g", no: "3", comment_no: "9"});
    });

    test("management needs a login session", async () => {
        const {dc, requests} = makeClient(() => json({}));
        await expect(dc.gallery("programming").management.blockImage(1, {rel1: "r1", rel2: "r2", imgSrc: "a.png", subject: "s"})).rejects.toBeInstanceOf(SessionRequiredError);
        expect(requests).toHaveLength(0);
    });
});
