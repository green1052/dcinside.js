import {expect, test} from "bun:test";
import {DCInside, type Session} from "../src";

export interface Captured {
    method: string;
    /** GET이면 쿼리, POST면 폼 필드입니다. redirect.php로 감싼 GET은 원래 URL을 풀어 둡니다. */
    url: URL;
    fields: Record<string, string>;
    files: Record<string, File>;
    raw: Request;
}

export const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {status});

/** fetch를 가로채 요청을 기록하는 클라이언트를 만듭니다. app_id는 미리 발급된 상태입니다. */
export function makeClient(respond: (req: Captured, index: number) => Response | Promise<Response>, session?: Session) {
    const requests: Captured[] = [];
    const fetchMock = (async (input: string | URL, init: RequestInit = {}) => {
        const captured = await capture(new Request(String(input), init));
        requests.push(captured);
        return respond(captured, requests.length - 1);
    }) as typeof fetch;

    const dc = new DCInside({
        http: {fetch: fetchMock},
        credentials: {
            androidId: "1", securityToken: "2", fid: "fid", refreshToken: "rt",
            clientToken: "fcm-token", appId: "APP", appIdIssuedAt: Date.now()
        },
        ...(session ? {session} : {})
    });
    dc.auth.appIdSettleMs = 0;
    return {dc, requests};
}

async function capture(raw: Request): Promise<Captured> {
    let url = new URL(raw.url);
    const fields: Record<string, string> = {};
    const files: Record<string, File> = {};
    if (raw.method === "GET") {
        const hash = url.searchParams.get("hash");
        if (url.pathname === "/api/redirect.php" && hash) url = new URL(Buffer.from(hash, "base64").toString());
        url.searchParams.forEach((value, key) => (fields[key] = value));
    } else if (/multipart|urlencoded/.test(raw.headers.get("content-type") ?? "")) {
        (await raw.clone().formData()).forEach((value, key) => {
            if (typeof value === "string") fields[key] = value;
            else files[key] = value;
        });
    }
    return {method: raw.method, url, fields, files, raw};
}

/** `POST app.dcinside.com/api/x` 형태의 요청 줄입니다. */
export const requestLine = ({method, url}: Captured) => `${method} ${url.host}${url.pathname}`;

/** 보낸 요청 하나를 돌려줍니다. 정확히 하나가 아니면 테스트가 실패합니다. */
export function only(requests: Captured[]): Captured {
    expect(requests).toHaveLength(1);
    return requests[0]!;
}

/** `requests[index]`입니다. 없으면 테스트가 실패합니다. */
export function at(requests: Captured[], index: number): Captured {
    expect(requests[index]).toBeDefined();
    return requests[index]!;
}

/** 요청이 실패하면 그 에러를 돌려줍니다. 성공하면 테스트가 실패합니다. */
export function failure(promise: Promise<unknown>): Promise<Error> {
    return promise.then(
        () => { throw new Error("요청이 성공했습니다"); },
        (error: unknown) => error as Error
    );
}

/** app_id 재발급 경로(app_check, mobile_app_verification)에 응답하고 나머지는 `respond`에 넘깁니다. */
export const withRenewal = (respond: (req: Captured, index: number) => Response, appId = "NEW") =>
    (req: Captured, index: number): Response =>
        req.url.hostname === "json2.dcinside.com" ? json({date: "20260101"})
        : req.url.pathname === "/auth/mobile_app_verification" ? json({app_id: appId})
        : respond(req, index);

export const anonymous: Session = {type: "anonymous", nickname: "ㅇㅇ", password: "1234"};
export const loggedIn: Session = {type: "login", id: "myid", password: "pw", userId: "myid", result: {result: true, user_id: "myid", user_no: "77"}};

/** [메서드 이름, 호출, 기대 요청 줄, 기대 필드(부분 일치)] */
type EndpointCase = [string, (dc: DCInside) => Promise<unknown>, string, Record<string, string>?];

/** 엔드포인트 계약 표를 테스트로 만듭니다. 각 행은 로그인 세션으로 호출하고 요청이 정확히 한 번 나갔는지 확인합니다. */
export function endpoints(cases: EndpointCase[]) {
    for (const [name, call, line, fields] of cases) {
        test(name, async () => {
            const {dc, requests} = makeClient(() => json({result: true}), loggedIn);
            await call(dc);
            expect(requests.map(requestLine)).toEqual([line]);
            if (fields) expect(only(requests).fields).toMatchObject(fields);
        });
    }
}
