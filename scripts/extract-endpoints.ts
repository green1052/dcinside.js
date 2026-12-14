// 앱의 요청 빌더 체인(nt=GET, pt=form POST, jt=multipart POST)을 풀어 엔드포인트 목록을 JSON으로 뽑습니다.
//
// 사용법: jadx로 APK를 디컴파일한 뒤
//   bun scripts/extract-endpoints.ts <jadx 출력>/sources > endpoints.json
//
// R8이 클래스를 defpackage로 모으고 람다를 합치므로, 새 앱 버전에서 빌더/URL 디스패처/파서 이름이 바뀌면 아래 상수를 고치세요.
// shortcut: jadx 0.7/0.8이 일부 멀티파트(jt)의 경로 호출을 생략하므로, 경로가 비어 있으면 classes*.dex 문자열로 확인하세요.
import {readdirSync, readFileSync, statSync} from "node:fs";
import {join} from "node:path";

const URL_DISPATCHERS = ["ss", "dv", "mu", "tu", "ar"];
const root = process.argv[2]!;

const cache = new Map<string, string | null>();
function readClass(cls: string): string | null {
    if (cache.has(cls)) return cache.get(cls)!;
    const p = cls.includes(".") ? `${root}/${cls.replace(/\./g, "/")}.java` : `${root}/defpackage/${cls}.java`;
    try {
        const s = readFileSync(p, "utf8");
        cache.set(cls, s);
        return s;
    } catch {
        cache.set(cls, null);
        return null;
    }
}

function parseUrlSwitch(cls: string) {
    const map = new Map<number | "default", string>();
    const m = /switch\s*\([^)]*\)\s*\{([\s\S]*)\}/.exec(readClass(cls) ?? "");
    if (!m) return map;
    let pending: (number | "default")[] = [];
    for (const line of m[1]!.split(/\r?\n/)) {
        const c = /case (\d+):/.exec(line);
        if (c) pending.push(Number(c[1]));
        else if (/default:/.test(line)) pending.push("default");
        else {
            const ret = /return "(https?:\/\/[^"]+)";/.exec(line);
            if (ret) {
                for (const k of pending) map.set(k, ret[1]!);
                pending = [];
            } else if (/\breturn\b|\bbreak;/.test(line)) pending = [];
        }
    }
    return map;
}

const urlMaps = Object.fromEntries(URL_DISPATCHERS.map((c) => [c, parseUrlSwitch(c)]));
const urlRe = new RegExp(`new (${URL_DISPATCHERS.join("|")})\\(([^)]+)\\)`);

function resolveUrl(expr: string, locals: Map<string, number>) {
    const m = urlRe.exec(expr);
    if (!m) return expr;
    const arg = m[2]!.trim();
    const n = /^\d+$/.test(arg) ? Number(arg) : locals.get(arg);
    const map = urlMaps[m[1]!]!;
    return n !== undefined ? map.get(n) ?? map.get("default") ?? `${m[1]}(${arg})` : `${m[1]}(${arg})`;
}

function resolveConst(token: string, fileSrc: string): string {
    token = token.trim();
    if (token.startsWith("\"") && token.endsWith("\"")) {
        try { return JSON.parse(token); } catch { return token; }
    }
    const dot = token.lastIndexOf(".");
    if (!/^[\w.$]+$/.test(token) || dot < 0) return token;
    const owner = token.slice(0, dot);
    const field = token.slice(dot + 1);
    const head = owner.split(".")[0]!;
    const imp = new RegExp(`^import ([\\w.]+\\.${head});`, "m").exec(fileSrc)?.[1];
    const src = readClass(imp ? [imp, ...owner.split(".").slice(1)].join(".") : owner);
    const fm = src && new RegExp(`\\b${field}\\s*=\\s*("(?:[^"\\\\]|\\\\.)*")`).exec(src);
    return fm ? JSON.parse(fm[1]!) : token;
}

function resolveParser(expr: string, locals: Map<string, number>, chunk: string) {
    const pick = (s: string) => {
        const models = [...s.matchAll(/yv5\.([ab])\([^,]+,\s*[^,]+,\s*([\w.$]+)\.class\)/g)].map((x) => `${x[1] === "b" ? "[]" : ""}${x[2]}`);
        const raw = [...s.matchAll(/uv\.e\(([\w.$]+)\.class/g)].map((x) => x[1]!);
        return [...new Set([...models, ...raw, ...(s.includes("dt.d(") ? ["ApiResult(dt.d)"] : [])])];
    };
    const m = /new ([a-zA-Z0-9_]+)\(([^)]*)\)/.exec(expr);
    if (!m) return expr.slice(0, 120);
    if (expr.includes("{")) return pick(chunk).join(", ") || "inline";
    const args = m[2]!.split(",").map((s) => s.trim()).filter(Boolean);
    const src = readClass(m[1]!);
    if (!src) return `${m[1]}(${args.join(",")})`;
    const idx = args.map((a) => (/^\d+$/.test(a) ? Number(a) : locals.get(a))).find((n) => n !== undefined);
    let body = src;
    if (idx !== undefined && src.includes("switch (")) {
        const sw = src.slice(src.indexOf("switch ("));
        body = new RegExp(`case ${idx}:([\\s\\S]*?)(?=\\n\\s*(?:case \\d+:|default:|\\}\\s*$))`).exec(sw)?.[1]
            ?? /default:([\s\S]*)/.exec(sw)?.[1]
            ?? src;
    }
    const found = pick(body);
    return found.length ? found.join(", ") : `${m[1]}(${idx ?? args.join(",")})`;
}

const files: string[] = [];
(function walk(dir: string) {
    for (const entry of readdirSync(dir)) {
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) walk(full);
        else if (entry.endsWith(".java")) files.push(full);
    }
})(root);

const specs = [];
for (const file of files) {
    const src = readFileSync(file, "utf8");
    if (!/new [npj]t\(\)/.test(src)) continue;
    const rel = file.slice(root.length + 1).replace(/\\/g, "/");
    const matches = [...src.matchAll(/(\w+)\s*=\s*new (nt|pt|jt)\(\);/g)];
    for (let i = 0; i < matches.length; i++) {
        const [v, kind, start] = [matches[i]![1]!, matches[i]![2]!, matches[i]!.index!];
        const before = src.slice(Math.max(0, start - 2000), start);
        const methods = [...before.matchAll(/(?:public|private|protected)\s+(?:static\s+)?(?:final\s+)?[\w<>$., ?]+\s+(\w+)\([^)]*\)/g)];
        const cases = [...before.matchAll(/\b(case \d+:|default:)/g)];
        const locals = new Map<string, number>();
        for (const im of src.slice(Math.max(0, start - 1500), start + 1500).matchAll(/\bint (\w+) = (\d+);/g)) {
            locals.set(im[1]!, Number(im[2]));
        }
        const after = src.slice(start, Math.min(matches[i + 1]?.index ?? src.length, start + 12000));
        const fm = new RegExp(`\\b${v}\\.f\\(([^;]+)\\)`).exec(after);
        const chunk = fm ? after.slice(0, fm.index + fm[0].length) : after.slice(0, 3000);
        const um = new RegExp(`\b${v}\.[pvw]\((new (?:${URL_DISPATCHERS.join("|")})\([^)]+\)|[^)]+)\)`).exec(chunk);
        const paths = [...chunk.matchAll(new RegExp(`(?:nt\\.k|u32\\.j)\\(${v},\\s*([^)]+)\\)|new r\\(${v},\\s*(?:11|i\\d*)\\)\\.invoke\\(([^)]+)\\)|\\brVar\\d*\\.invoke\\(([^)]+)\\)`, "g"))]
            .map((m) => resolveConst((m[1] ?? m[2] ?? m[3])!, src));
        const params = [...chunk.matchAll(new RegExp(`(?:nt\\.m|pt\\.t|jt\\.t)\\(${v},\\s*([^,]+),|u32\\.u\\([^,]+,\\s*${v},\\s*([^)]+)\\)|\\bftVar\\d*\\.invoke\\(([^,]+),`, "g"))]
            .map((m) => resolveConst((m[1] ?? m[2] ?? m[3])!, src));
        const filesArg = [...chunk.matchAll(new RegExp(`jt\\.u\\(${v},\\s*([^,]+),`, "g"))].map((m) => resolveConst(m[1]!, src));
        specs.push({
            file: rel,
            location: [methods.at(-1)?.[1] ?? "?", cases.at(-1)?.[1] ?? ""].filter(Boolean).join(" "),
            method: kind === "nt" ? "GET" : kind === "pt" ? "POST(form)" : "POST(multipart)",
            redirect: new RegExp(`\\b${v}\\.n\\(\\)`).test(chunk),
            url: (um ? resolveUrl(um[1]!, locals) : "?") + paths.join("/"),
            params: [...new Set(params)],
            files: filesArg,
            response: fm ? resolveParser(fm[1]!, locals, chunk) : null
        });
    }
}
console.log(JSON.stringify(specs.sort((a, b) => a.url.localeCompare(b.url)), null, 1));
