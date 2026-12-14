// 앱 Gson 모델에서 응답 타입(src/types/responses.ts)과 런타임 스키마(src/types/schema.json)를 생성합니다.
//
// 사용법: jadx로 APK를 디컴파일한 뒤
//   bun scripts/gen-types.ts <jadx 출력>/sources src/types
// 새 앱 버전에서 모델 클래스 이름(난독화)이 바뀌면 아래 TOP 표를 고쳐야 합니다.
import {existsSync, readFileSync, writeFileSync} from "node:fs";
import {APP} from "../src";

const root = process.argv[2]!;
const outDir = process.argv[3]!;

/** 최상위 응답 모델(fqcn → TS 이름)입니다. 구역별로 묶었습니다. */
const TOP: Record<string, Record<string, string>> = {
    "공통": {"defpackage.o0a": "ApiResult"},
    "인증": {"defpackage.r86": "LoginResult"},
    "게시글": {
        "defpackage.wd8": "ArticleListResponse",
        "defpackage.kn8": "ArticleViewResponse",
        "com.dcinside.app.model.PostImage": "ArticleImage",
        "com.dcinside.app.model.PostModify": "ArticleModifyInfo",
        "defpackage.p68": "ArticleDeleteResult",
        "defpackage.y16": "ArticleVoteResult",
        "com.dcinside.app.model.RelationData": "RelatedGalleryArticles",
        "defpackage.ad7": "OgLink",
        "defpackage.vub": "ArticleTransferResult",
        "defpackage.wz9": "PollFinishResult",
        "com.dcinside.app.model.AiPoll": "AiPoll"
    },
    "댓글": {
        "defpackage.qt9": "CommentListResponse",
        "defpackage.pn8": "CommentSearchResponse",
        "defpackage.es1": "CommentModifyResult"
    },
    "갤러리": {
        "com.dcinside.app.model.MinorInfo": "GalleryIntro",
        "defpackage.kf4": "PersonGalleryProfile",
        "defpackage.x3c": "UserGallogCount",
        "defpackage.pm9": "GalleryRankInfo",
        "com.dcinside.app.model.MajorRanking": "MajorGalleryRanking",
        "com.dcinside.app.model.MinorRanking": "MinorGalleryRanking",
        "defpackage.q16": "RecommendArticle",
        "defpackage.fc6": "MainContent",
        "defpackage.ec6": "LiveBestArticle",
        "defpackage.fu5": "GalleryCategory",
        "defpackage.su5": "GalleryNameEntry",
        "defpackage.v49": "PumGalleryInfo",
        "defpackage.c59": "PumHistory"
    },
    "관리": {
        "defpackage.od6": "ManageHistoryResponse",
        "defpackage.qe6": "ManagerInfo",
        "defpackage.oe6": "ManagerEntrustResult",
        "defpackage.se6": "ManagerAppointResult",
        "defpackage.iu6": "ManagerActionResult"
    },
    "검색": {"defpackage.zqb": "SearchResponse"},
    "알림": {
        "defpackage.wa7": "AlarmMessageList",
        "defpackage.ag8": "ArticleAlarmConfig",
        "defpackage.a79": "KeywordAlarmSubscriptions",
        "defpackage.a79.b": "AlarmSubscriptions",
        "defpackage.y69": "AlarmSetting",
        "defpackage.kf6": "MinorNotificationResponse"
    },
    "사용자": {
        "defpackage.qv3": "MyGalleryResponse",
        "defpackage.nd6": "ManagedGallery",
        "defpackage.k37": "JoinedMiniGalleries",
        "defpackage.kt5": "MiniGalleryJoinResponse",
        "defpackage.lt5": "MiniGalleryJoinConfirmResult",
        "defpackage.lu0": "HitconSettingResult",
        "defpackage.l9a": "ScrapFolderList",
        "defpackage.laa": "ScrapFolderResult",
        "defpackage.jaa": "ScrapShareResult",
        "defpackage.baa": "ScrapShareMultiResult"
    },
    "디시콘": {
        "defpackage.ud2": "DCConListResponse",
        "defpackage.td2": "DCConItem",
        "defpackage.od2": "DCConPackageDetail",
        "defpackage.gf2": "DCConBuyResult",
        "defpackage.pe2": "DCConInsertResult",
        "defpackage.hk2": "DCConSettingList",
        "com.dcinside.app.model.BigDcconResult": "BigDCConResult",
        "defpackage.gk2": "DCConFolderResult",
        "defpackage.rd2": "DCConFolderList",
        "defpackage.ok2": "DCConSearchResult"
    },
    "업로드": {
        "com.dcinside.app.model.VideoUploadResult": "VideoUploadResult",
        "com.dcinside.app.model.VideoInfoUploadResult": "VideoInfoResult",
        "defpackage.qmc": "VoiceDownloadResult"
    },
    "자동짤": {
        "defpackage.mf0": "AutoImageList",
        "defpackage.rf0": "AutoImageSettingResult",
        "defpackage.ji4": "AutoImageGalleryList",
        "defpackage.e37": "AutoImageUploadResult"
    },
    "앱": {
        "defpackage.s4": "AppCheck",
        "defpackage.d3c": "AppUpdateNotice",
        "defpackage.na7": "AppNotice"
    }
};

const cache = new Map<string, string>();
// gson 어노테이션을 import해 `@c(`(5.3.20)나 `@yha(`(5.3.40)로 쓴 파일도 같은 정규식으로 읽도록 전체 이름으로 바꿉니다.
const normalize = (src: string) => src.replace(/@(?:c|yha)\(/g, "@com.google.gson.annotations.c(");
// 앱이 읽지 않는 필드는 R8가 타입을 지웁니다(5.3.40 oe6.data는 int). 서버 모양을 아는 필드는 여기서 적어줍니다.
const FIELD_TYPES: Record<string, Record<string, string>> = {"defpackage.oe6": {data: "List<se6>"}};
const read = (p: string) => cache.get(p) ?? (cache.set(p, normalize(readFileSync(p, "utf8"))), cache.get(p)!);

function locate(fqcn: string) {
    const parts = fqcn.split(".");
    for (let i = parts.length; i > 0; i--) {
        const path = `${root}/${parts.slice(0, i).join("/")}.java`;
        if (!existsSync(path)) continue;
        const src = read(path);
        let body = src, kind = "class", decl = "";
        for (const inner of parts.slice(i - 1)) {
            // 가장 얕은 깊이의 선언(직접 자식 클래스)을 고릅니다.
            const re = new RegExp(String.raw`\b(class|enum|interface) ${inner.replace("$", "\\$")}\b([^{]*)\{`, "g");
            let m: RegExpExecArray | null = null;
            let best = Infinity;
            for (const c of body.matchAll(re)) {
                let depth = 0;
                for (let k = 0; k < c.index!; k++) depth += body[k] === "{" ? 1 : body[k] === "}" ? -1 : 0;
                if (depth < best) [best, m] = [depth, c as RegExpExecArray];
            }
            if (!m) return null;
            kind = m[1]!;
            decl = m[2]!;
            body = block(body, m.index + m[0].length - 1);
        }
        return {body, kind, decl, src};
    }
    return null;
}

function block(text: string, open: number) {
    let depth = 0;
    for (let i = open; i < text.length; i++) {
        if (text[i] === "{") depth++;
        else if (text[i] === "}" && --depth === 0) return text.slice(open + 1, i);
    }
    return text.slice(open + 1);
}

function ownLevel(body: string) {
    let out = "", depth = 0;
    for (const ch of body) {
        if (ch === "{") depth++;
        if (depth === 0) out += ch;
        if (ch === "}") depth--;
    }
    return out;
}

/** jadx가 `NotificationCompat.f27181G0`, `extends AbstractC6879d1`처럼 import한 단순 이름을 쓰면 import에서 전체 이름을 찾습니다. */
function qualify(name: string, owner: string, src = locate(owner)?.src ?? "") {
    const [head, ...rest] = name.split(".");
    const imported = new RegExp(String.raw`^import ([\w.]+\.${head});`, "m").exec(src)?.[1];
    if (imported) return [imported, ...rest].join(".");
    if (name.includes(".")) return name;
    // 자바처럼 자기 내부 클래스 → 바깥 클래스의 내부 클래스 → 같은 패키지 순으로 찾습니다.
    const parts = owner.split(".");
    for (let i = parts.length; i > 0; i--) {
        const candidate = `${parts.slice(0, i).join(".")}.${name}`;
        if (locate(candidate) || existsSync(`${root}/${parts.slice(0, i).join("/")}`)) return candidate;
    }
    return name;
}

function resolveConst(expr: string, owner: string, src: string): string {
    expr = expr.trim();
    if (expr.startsWith("\"")) return JSON.parse(expr);
    const i = expr.lastIndexOf(".");
    const loc = locate(qualify(expr.slice(0, i), owner, src));
    const m = loc && new RegExp(String.raw`\b${expr.slice(i + 1)} = ("(?:[^"\\]|\\.)*")`).exec(loc.body);
    if (!m) throw new Error(`unresolved const ${expr}`);
    return JSON.parse(m[1]!);
}

const names = new Map<string, string>();
const used = new Set<string>();
const sections = new Map<string, string[]>();
let currentSection = "";
const readable = (simple: string) => simple.length > 3 && !/^C\d+[a-z]?$/.test(simple) && /^[A-Z]/.test(simple);
const pascal = (s: string) => s.replace(/(^|[_\-\s]+)([a-z0-9])/gi, (_, __, c: string) => c.toUpperCase());
const unique = (n: string) => {
    let name = n, i = 2;
    while (used.has(name)) name = `${n}${i++}`;
    used.add(name);
    return name;
};

/**
 * 자바 필드 타입을 [TS 타입, 런타임 스펙]으로 바꿉니다.
 * 스펙: s=문자열, i=int(앱 IntTypeAdapter 규칙), n=그 밖의 숫자, b=불리언, ?=모름,
 * 모델 이름, "스펙[]"=배열, "{스펙}"=문자열 키 맵
 */
function tsType(javaType: string, owner: string, hint: string): [string, string] {
    const t = javaType.replace(/java\.(lang|util)\./g, "").trim();
    if (/^(String|CharSequence)$/.test(t)) return ["string", "s"];
    if (/^(int|Integer)$/.test(t)) return ["number", "i"];
    if (/^(long|Long|double|Double|float|Float|short|Short|byte)$/.test(t)) return ["number", "n"];
    if (/^(boolean|Boolean)$/.test(t)) return ["boolean", "b"];
    const arr = /^(?:List|ArrayList|Collection|Set|HashSet|LinkedList)<(?:\? extends )?(.+)>$/.exec(t) ?? /^(.+)\[\]$/.exec(t);
    if (arr) {
        const [ts, spec] = tsType(arr[1]!, owner, hint.replace(/(_list|List|s)$/, "") || hint);
        return [`${wrap(ts)}[]`, `${spec}[]`];
    }
    const map = /^(?:Map|HashMap|LinkedHashMap)<String, ?(.+)>$/.exec(t);
    if (map) {
        const [ts, spec] = tsType(map[1]!, owner, hint);
        return [`Record<string, ${ts}>`, `{${spec}}`];
    }
    if (/^(Object|com\.google\.gson\.\w+|org\.json\.\w+)$/.test(t)) return ["unknown", "?"];
    const name = emit(qualify(t, owner), hint);
    return [name, enums.has(name) ? "s" : name];
}
const wrap = (t: string) => (t.includes("|") ? `(${t})` : t);

const done = new Set<string>();
const enums = new Set<string>();
const schema = new Map<string, Record<string, string>>();
function emit(fqcn: string, hint: string, top?: string): string {
    if (done.has(fqcn)) return names.get(fqcn)!;
    done.add(fqcn);
    if (names.has(fqcn)) top = names.get(fqcn);
    const loc = locate(fqcn);
    if (!loc) throw new Error(`cannot locate ${fqcn}`);
    const simple = fqcn.split(".").pop()!;
    const name = top ?? unique(readable(simple) ? simple : hint);
    names.set(fqcn, name);
    const lines: string[] = [];
    if (loc.kind === "enum") {
        const vals = [...ownLevel(loc.body).matchAll(/(?:@com\.google\.gson\.annotations\.c\(("[^"]*")\)\s*)?\n\s*([A-Z_0-9]+)\(("[^"]*")?/g)]
            .map((v) => JSON.stringify(v[1] ? JSON.parse(v[1]) : v[3] ? JSON.parse(v[3]) : v[2]));
        enums.add(name);
        push(`/** 앱 모델 \`${fqcn}\` */\nexport type ${name} = ${vals.length ? vals.join(" | ") : "string"};`);
        return name;
    }
    const own = ownLevel(loc.body);
    const fieldRe = /@com\.google\.gson\.annotations\.c\((?:alternate = (?:\{[^}]*\})?, )?(?:value = )?([^,)]+)[^)]*\)\s*(?:@[\w.]+(?:\([^)]*\))?\s*)*(?:(?:private|public|protected|final|transient|volatile)\s+)*([\w.$<>, ?\[\]]+?)\s+(\w+)\s*(?:=[^;]*)?;/g;
    const pending: [string, string][] = [];
    for (const m of own.matchAll(fieldRe)) pending.push([resolveConst(m[1]!, fqcn, loc.src), m[2]!]);
    const rawExt = /\bextends ([\w.$]+)/.exec(loc.decl)?.[1];
    const ext = rawExt && qualify(rawExt, fqcn, loc.src);
    let parent = "";
    const fields: Record<string, string> = {};
    // fj9는 5.3.40에서 난독화된 io.realm.RealmObject입니다.
    if (ext && !/^(?:java|android|kotlin|io\.realm|androidx)\.|^defpackage\.fj9$/.test(ext)) {
        const [p] = tsType(ext, fqcn, `${name}Base`);
        if (p !== "unknown") {
            parent = ` extends ${p}`;
            Object.assign(fields, schema.get(p));
        }
    }
    for (const [key, type] of pending) {
        const prop = /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
        const [ts, spec] = tsType(FIELD_TYPES[fqcn]?.[key] ?? type, fqcn, name + pascal(key));
        lines.push(`    ${prop}?: ${ts};`);
        fields[key] = spec;
    }
    schema.set(name, fields);
    push(`/** 앱 모델 \`${fqcn}\` */\nexport interface ${name}${parent} {\n${lines.join("\n")}${lines.length ? "\n" : ""}}`);
    return name;
}

function push(decl: string) {
    sections.get(currentSection)!.push(decl);
}

for (const [section, entries] of Object.entries(TOP)) {
    currentSection = section;
    sections.set(section, []);
    for (const [fqcn, name] of Object.entries(entries)) { used.add(name); names.set(fqcn, name); }
}
// 내부 모델 이름은 첫 필드에서 지어서 필드 순서가 바뀌면 달라집니다. 이미 공개한 이름은 여기서 고정합니다.
for (const [fqcn, name] of Object.entries({"defpackage.kn8.a": "ArticleViewResponseViewMain", "defpackage.pv3": "MyGalleryResponseMygall"})) { used.add(name); names.set(fqcn, name); }
for (const [section, entries] of Object.entries(TOP)) {
    currentSection = section;
    for (const [fqcn, name] of Object.entries(entries)) emit(fqcn, name, name);
}

let out = `// 이 파일은 디시인사이드 공식 앱 ${APP.versionName}(${APP.versionCode})의 Gson 응답 모델에서 생성했습니다.
// 서버가 내려주는 키 이름을 그대로 쓰며, 모든 필드는 서버 사정에 따라 빠질 수 있어 optional입니다.
`;
for (const [section, decls] of sections) {
    if (!decls.length) continue;
    out += `\n// ── ${section} ${"─".repeat(Math.max(0, 70 - section.length))}\n\n${decls.join("\n\n")}\n`;
}
const topNames = Object.values(TOP).flatMap((entries) => Object.values(entries));
out += `\n/** \`Http\`의 \`as\` 옵션에 쓰는 응답 이름과 타입입니다. */\nexport interface ResponseMap {\n${topNames.map((n) => `    ${n}: ${n};`).join("\n")}\n}\n`;
writeFileSync(`${outDir}/responses.ts`, out);

// 모델 이름 → {키: 스펙}. JSON이라 선언 파일(.d.ts)에 값이 실리지 않습니다. diff가 보기 좋게 모델당 한 줄입니다.
const lines = [...schema].sort(([a], [b]) => a.localeCompare(b)).map(([name, fields]) => `${JSON.stringify(name)}:${JSON.stringify(fields)}`);
writeFileSync(`${outDir}/schema.json`, `{\n${lines.join(",\n")}\n}\n`);
console.log(`${[...sections.values()].flat().length} declarations`);
