import type {CaptchaAnswer} from "../auth";
import {HOST} from "../constants";
import type {Fields} from "../http";
import type {
    AiPoll,
    ApiResult,
    ArticleDeleteResult,
    ArticleImage,
    ArticleListResponse,
    ArticleModifyInfo,
    ArticleViewResponse,
    ArticleVoteResult,
    GalleryIntro,
    MiniGalleryJoinConfirmResult,
    MiniGalleryJoinResponse,
    PersonGalleryProfile,
    PumGalleryInfo,
    PumHistory,
    RelatedGalleryArticles
} from "../types/responses";
import {indexed, javaUrlEncode, textToHtml} from "../util";
import {
    ArticleApi,
    type AiPollCreateOptions,
    type ArticleListOptions,
    type ArticleReadOptions,
    type ArticleWriteOptions,
    type PollCreateOptions
} from "./articles";
import {Api, type ApiContext} from "./context";
import {CommentApi} from "./comments";
import {ManagementApi} from "./management";
import {GalleryNotificationApi} from "./notifications";
import {GalleryUploadApi} from "./uploads";

/**
 * 갤러리 하나에 묶인 API입니다. `client.gallery(id)`로 만듭니다.
 *
 * 목록/글쓰기/갤러리 정보는 그대로 갖고(`list`, `write`, `info` …), 글 하나는 `article(no)`,
 * 알림·매니저 기능·업로드는 `notifications`처럼 묶여 있습니다. 목록/읽기는 세션 없이,
 * 쓰기/삭제/추천은 세션(익명 또는 로그인)이 필요합니다.
 */
export class Gallery extends ArticleApi {
    readonly notifications: GalleryNotificationApi;
    readonly management: ManagementApi;
    readonly uploads: GalleryUploadApi;

    constructor(ctx: ApiContext, readonly id: string) {
        super(ctx);
        this.notifications = new GalleryNotificationApi(ctx, id);
        this.management = new ManagementApi(ctx, id);
        this.uploads = new GalleryUploadApi(ctx, id);
    }

    /** 게시글 목록과 갤러리 정보를 가져옵니다. (`gall_list_new.php`) */
    async list(options: ArticleListOptions = {}): Promise<ArticleListResponse> {
        const {search} = options;
        return this.get("ArticleListResponse", `${HOST.app}/api/gall_list_new.php`, {
            id: this.id,
            page: options.page ?? 1,
            s_type: search ? search.type ?? "subject_m" : undefined,
            serVal: search?.keyword,
            ser_pos: search?.pos,
            confirm_id: this.userId,
            headid: options.headId,
            pageLastHeadnum: options.lastHeadNum,
            boardtype: options.thumbnail ? "I" : undefined,
            date: options.date,
            ...(options.filter ? {[options.filter]: "1"} : {})
        });
    }

    /** 빈 페이지나 같은 페이지가 나올 때까지 목록을 페이지 단위로 순회합니다. */
    async* pages(options: ArticleListOptions = {}): AsyncGenerator<ArticleListResponse> {
        let previous: number | undefined;
        for (let page = options.page ?? 1; ; page++) {
            const result = await this.list({...options, page});
            const first = result.gall_list?.[0]?.no;
            // 마지막 페이지를 넘기면 서버가 같은 페이지를 다시 주기도 합니다.
            if (first === undefined || first === previous) return;
            previous = first;
            yield result;
        }
    }

    /** 글 핸들입니다. 만드는 데 네트워크 요청은 없습니다. */
    article(no: number): Article {
        return new Article(this.ctx, this.id, no);
    }

    /** 글을 쓰거나(`articleNo` 없음) 수정합니다. (`_app_write_api.php`) */
    async write(options: ArticleWriteOptions): Promise<ApiResult> {
        const session = this.requireSession();
        const fields: Fields = {
            id: this.id,
            mode: options.validateOnly ? "validate" : options.articleNo ? "modify" : "write",
            no: options.validateOnly ? undefined : options.articleNo,
            client_token: await this.clientToken(),
            head_name: options.headText?.name,
            head_no: options.headText?.no,
            subject: javaUrlEncode(options.subject),
            ...(session.type === "anonymous"
                ? {adult_code: options.adultCode, name: javaUrlEncode(session.nickname), password: session.password}
                : {user_id: session.userId}),
            ...indexed("file_del_img", options.deleteFiles),
            code: options.captcha?.key,
            dcblock: options.captcha?.code,
            fix: options.fix ? "true" : "",
            secret_use: options.secret ? "1" : "0",
            secret_password: typeof options.secret === "string" ? options.secret : undefined,
            vote: options.vote,
            aivote: options.aiVote,
            auto_del_time: options.autoDeleteTime,
            ...indexed("movie_data", options.movies),
            is_quick: "0",
            use_gall_nickname: options.useGalleryNickname ?? false,
            ...options.pum,
            not_allowed_pum: "0",
            write_movie: options.validateOnly || options.articleNo ? undefined : options.movies?.length ? "1" : "0"
        };

        let images = 0;
        options.content.forEach((raw, index) => {
            const block = typeof raw === "string" ? {type: "text" as const, text: raw} : raw;
            const key = `memo_block[${index}]`;
            if (block.type === "text") fields[key] = encodeMemo(`<div>${textToHtml(block.text)}</div>`);
            else if (block.type === "html") fields[key] = encodeMemo(block.html);
            else if (block.type === "image") {
                fields[key] = `Dc_App_Img_${images}`;
                fields[`upload[${images++}]`] = block.file;
            } else {
                fields[key] = encodeMemo(block.tag);
                fields[`detail_idx[${index}]`] = block.packageIdx ? `${block.packageIdx}|dccon|${block.detailIdx}` : block.detailIdx;
            }
        });

        return this.post("ApiResult", `${HOST.upload}/_app_write_api.php`, fields);
    }

    /** 연관 갤러리/디시콘 정보입니다. (`relation_list.php`) */
    async related(): Promise<RelatedGalleryArticles> {
        return this.post("RelatedGalleryArticles", `${HOST.app}/api/relation_list.php`, {
            id: this.id,
            client_token: await this.clientToken()
        });
    }

    /** 투표를 만듭니다. 응답의 투표 키를 `write({vote})`에 넘기세요. (`_app_vote_upload.php`) */
    async createPoll(options: PollCreateOptions): Promise<ApiResult> {
        const fields: Fields = {
            id: this.id,
            client_token: await this.clientToken(),
            user_id: this.userId,
            title: options.title,
            multi: options.multiple ? "1" : "0",
            multi_cnt: options.multiple ? String(options.multiple).padStart(2, "0") : undefined,
            preview: String(options.preview ? 1 : 0).padStart(2, "0"),
            end_date_set: options.endDate ? "1" : "0",
            end_date: options.endDate,
            permission: options.permission,
            ...indexed("voteItem", options.items)
        };
        options.images?.forEach((image, index) => (fields[`vote_img[${index}]`] = image));
        return this.post("ApiResult", `${HOST.upload}/_app_vote_upload.php`, fields);
    }

    /** AI 투표 초안을 생성합니다. 응답의 `key`를 `write({aiVote})`에 넘기세요. (`aivote/create`) */
    async createAiPoll(options: AiPollCreateOptions): Promise<AiPoll> {
        return this.post("AiPoll", `${HOST.app}/api/aivote/create`, {
            user_id: this.userId,
            id: this.id,
            subject: options.subject,
            memo: options.memo,
            no: options.articleNo,
            src_gall_id: options.source?.gallery,
            src_no: options.source?.no,
            multi: options.multiple ?? false,
            permission: options.permission,
            ends_at: options.endsAt
        });
    }

    /** AI 투표 초안을 불러옵니다. (`aivote/draft`) */
    async aiPollDraft(key: string): Promise<AiPoll> {
        return this.post("AiPoll", `${HOST.app}/api/aivote/draft`, {user_id: this.userId, id: this.id, key});
    }

    /** AI 투표 초안을 수정해 저장합니다. (`aivote/draft_save`) */
    async saveAiPollDraft(
        key: string,
        draft: { title?: string; options?: string[]; multiple?: boolean; permission?: string; endsAt?: string }
    ): Promise<ApiResult> {
        return this.post("ApiResult", `${HOST.app}/api/aivote/draft_save`, {
            user_id: this.userId,
            id: this.id,
            key,
            title: draft.title,
            ...indexed("options", draft.options),
            multi: draft.multiple,
            permission: draft.permission,
            ends_at: draft.endsAt
        });
    }

    /** 갤러리 소개/매니저/미니갤 정보입니다. 메인 갤러리는 `main: true`를 넘기세요. (`minor_info`, `gall_info`) */
    async info(options: { main?: boolean } = {}): Promise<GalleryIntro> {
        return this.post("GalleryIntro", `${HOST.app}/api/${options.main ? "gall_info" : "minor_info"}`, {
            id: this.id,
            user_id: this.userId
        });
    }

    /** 인물 갤러리 프로필입니다. (`person_profile`) */
    async personProfile(): Promise<PersonGalleryProfile> {
        return this.get("PersonGalleryProfile", `${HOST.app}/api/person_profile`, {id: this.id});
    }

    /** 펌 갤러리 정보입니다. (`pum/gall_info`) */
    async pumInfo(): Promise<PumGalleryInfo> {
        return this.get("PumGalleryInfo", `${HOST.app}/api/pum/gall_info`, {confirm_id: this.userId, id: this.id});
    }

    /** 이미지/동영상 업로드 제한 여부입니다. 제한이면 `ApiError`가 납니다. (`chk_upload_restriction`) */
    async uploadRestriction(kind: "img" | "movie"): Promise<ApiResult> {
        return this.get("ApiResult", `${HOST.app}/api/chk_upload_restriction`, {id: this.id, mode: kind});
    }

    /** 즐겨찾기에 이 갤러리를 추가합니다. 로그인이 필요합니다. (`mygall_modify.php`, `favori_gall`) */
    async addFavorite(name: string): Promise<ApiResult> {
        return this.post("ApiResult", `${HOST.app}/api/mygall_modify.php`, {
            user_id: this.requireLogin().userId,
            gall_id: this.id,
            gall_nm: name,
            mode: "favori_gall"
        });
    }

    /** 미니 갤러리 가입을 시작합니다. 응답에 가입 질문이 있으면 `confirmMiniJoin()`으로 답하세요. (`memberjoin`) */
    async joinMini(): Promise<MiniGalleryJoinResponse> {
        return this.post("MiniGalleryJoinResponse", `${HOST.app}/api/memberjoin`, {
            user_id: this.requireLogin().userId,
            id: this.id
        });
    }

    /** 미니 갤러리 가입을 신청합니다. `answer`는 가입 질문 답입니다. (`memberjoin_ok`) */
    async confirmMiniJoin(answer?: string): Promise<MiniGalleryJoinConfirmResult> {
        return this.post("MiniGalleryJoinConfirmResult", `${HOST.app}/api/memberjoin_ok`, {
            user_id: this.requireLogin().userId,
            id: this.id,
            question_memo: answer
        });
    }

    /** 미니 갤러리 가입 신청을 취소합니다. (`memberjoincancel`) */
    async cancelMiniJoin(): Promise<ApiResult> {
        return this.post("ApiResult", `${HOST.app}/api/memberjoincancel`, {user_id: this.requireLogin().userId, id: this.id});
    }

    /** 미니 갤러리에서 탈퇴합니다. (`memberout_ok`) */
    async quitMini(): Promise<ApiResult> {
        return this.post("ApiResult", `${HOST.app}/api/memberout_ok`, {user_id: this.requireLogin().userId, id: this.id});
    }
}

/**
 * 게시글 하나에 묶인 API입니다. `client.gallery(id).article(no)`로 만듭니다. 댓글은 `comments`에 있습니다.
 */
export class Article extends Api {
    readonly comments: CommentApi;

    constructor(ctx: ApiContext, readonly id: string, readonly no: number) {
        super(ctx);
        this.comments = new CommentApi(ctx, id, no);
    }

    /** 게시글 본문과 정보를 읽습니다. (`gall_view_new.php`) */
    async read(options: ArticleReadOptions = {}): Promise<ArticleViewResponse> {
        return this.get("ArticleViewResponse", `${HOST.app}/api/gall_view_new.php`, {
            id: this.id,
            no: this.no,
            confirm_id: this.userId,
            permission_pw: options.password,
            headid: options.headId,
            client_id: await this.clientToken()
        });
    }

    /** 본문 이미지 원본 주소 목록입니다. (`view_img.php`) */
    async images(): Promise<ArticleImage[]> {
        return this.getList("ArticleImage", `${HOST.app}/api/view_img.php`, {id: this.id, no: this.no, confirm_id: this.userId});
    }

    /** 수정 화면에 필요한 기존 제목/본문/첨부를 가져옵니다. (`gall_modify.php`) */
    async modifyInfo(): Promise<ArticleModifyInfo> {
        return this.post("ArticleModifyInfo", `${HOST.app}/api/gall_modify.php`, {id: this.id, no: this.no, ...this.owner()});
    }

    /** 글을 삭제합니다. (`gall_del.php`) */
    async delete(options: { checkLimit?: boolean } = {}): Promise<ArticleDeleteResult> {
        const session = this.requireSession();
        return this.post("ArticleDeleteResult", `${HOST.app}/api/gall_del.php`, {
            ...(session.type === "anonymous" ? {write_pw: session.password} : {user_id: session.userId}),
            client_token: await this.clientToken(),
            id: this.id,
            no: this.no,
            mode: "board_del2",
            del_limit_chk: options.checkLimit ? "1" : undefined
        });
    }

    /** 추천합니다. 캡챠가 필요하면 `CaptchaRequiredError`가 납니다. (`_recommend_up.php`) */
    async upvote(captcha?: CaptchaAnswer): Promise<ArticleVoteResult> {
        return this.vote("_recommend_up.php", captcha);
    }

    /** 비추천합니다. (`_recommend_down.php`) */
    async downvote(captcha?: CaptchaAnswer): Promise<ArticleVoteResult> {
        return this.vote("_recommend_down.php", captcha);
    }

    /**
     * 실베 추천(힛추)을 보냅니다. (`hit_recommend`)
     * @deprecated 앱 5.3.40이 이 엔드포인트를 제거했습니다.
     */
    async hitRecommend(): Promise<ApiResult> {
        return this.post("ApiResult", `${HOST.app}/api/hit_recommend`, {id: this.id, no: this.no, confirm_id: this.userId});
    }

    /** 베스트 콘텐츠 추천을 보냅니다. (`bestcontent/recommend`) */
    async bestRecommend(): Promise<ApiResult> {
        return this.post("ApiResult", `${HOST.app}/bestcontent/recommend`, {id: this.id, no: this.no, confirm_id: this.userId});
    }

    /** 앱의 신고 웹페이지 주소입니다. */
    async reportUrl(): Promise<string> {
        const url = await this.appUrl(`${HOST.mobile}/api/report.php`);
        url.searchParams.set("id", this.id);
        url.searchParams.set("no", String(this.no));
        return url.toString();
    }

    /** 투표 마감일을 바꿉니다. (`votemodify`) */
    async modifyPoll(voteConfirm: string, endDate?: string): Promise<ApiResult> {
        return this.post("ApiResult", `${HOST.app}/api/votemodify`, {
            user_id: this.userId,
            id: this.id,
            no: this.no,
            vote_confirm: voteConfirm,
            end_date_set: endDate ? "1" : "0",
            end_date: endDate
        });
    }

    /** 글의 펌 이력입니다. (`pum/history`) */
    async pumHistory(): Promise<PumHistory> {
        return this.get("PumHistory", `${HOST.app}/api/pum/history`, {id: this.id, no: this.no});
    }

    private vote(path: string, captcha?: CaptchaAnswer): Promise<ArticleVoteResult> {
        return this.post("ArticleVoteResult", `${HOST.app}/api/${path}`, {
            id: this.id,
            confirm_id: this.userId,
            no: this.no,
            rand_code: captcha?.key,
            captcha_code: captcha?.code
        });
    }

    /** 익명이면 비밀번호, 로그인이면 user_id를 담습니다. */
    private owner(): Fields {
        const session = this.requireSession();
        return session.type === "anonymous" ? {password: session.password} : {user_id: session.userId};
    }
}

/** 앱처럼 본문 블록을 URL 인코딩하되 줄바꿈은 그대로 둡니다. */
function encodeMemo(html: string): string {
    return javaUrlEncode(html).replace(/%0A/g, "\n");
}
