import {describe, expect, test} from "bun:test";
import {normalize} from "../src/normalize";
import {json, makeClient} from "./helpers";

describe("normalize (app Gson rules)", () => {
    test("scalars", () => {
        const cases: [unknown, string, unknown][] = [
            [12, "s", "12"], [true, "s", "true"], [null, "s", undefined],
            // IntTypeAdapter: null/"" -> 0, boolean -> 1/0
            ["42", "i", 42], ["", "i", 0], [null, "i", 0], [true, "i", 1], ["abc", "i", undefined],
            ["1.5", "n", 1.5], ["", "n", undefined],
            ["true", "b", true], ["Y", "b", true], [0, "b", false]
        ];
        for (const [value, spec, expected] of cases) expect(normalize(value, spec)).toBe(expected);
    });

    test("models keep unknown keys and drop values that cannot be converted", () => {
        expect(normalize({no: "100", subject: 7, extra: "kept", member_icon: "x"}, "PostItem"))
            .toEqual({no: 100, subject: "7", extra: "kept"});
    });

    test("arrays accept PHP-style numeric-key objects", () => {
        expect(normalize({0: {no: "1"}, 1: {no: "2"}}, "PostItem[]")).toEqual([{no: 1}, {no: 2}]);
    });

    test("API responses come back with the declared types", async () => {
        const {dc} = makeClient(() => json([{
            result: true,
            gall_info: [{gall_title: "프로그래밍", is_minor: "false", file_cnt: "5"}],
            gall_list: [{no: "123", hit: "45", subject: 999, member_icon: null}]
        }]));
        const list = await dc.articles.list({gallery: "programming"});

        expect(list.result).toBe("true");
        expect(list.gall_info?.[0]).toEqual({gall_title: "프로그래밍", is_minor: false, file_cnt: 5});
        expect(list.gall_list?.[0]).toEqual({no: 123, hit: 45, subject: "999", member_icon: 0});
    });
});
