import type {CaptchaAnswer} from "../auth";
import {HOST} from "../constants";
import type {Fields} from "../http";
import type {ApiResult, ArticleTransferResult, OgLink, PollFinishResult} from "../types/responses";
import {Api} from "./context";

/** 게시글 검색 대상입니다. */
export type ArticleSearchType = "subject_m" | "subject" | "memo" | "name" | "comment" | "date";

export interface ArticleListOptions {
    page?: number;
    search?: {
        keyword: string;
        /** 기본 `subject_m`(제목+내용)입니다. */
        type?: ArticleSearchType;
        /** 이전 응답 `gall_info[0].ser_pos`입니다. 다음 검색 구간을 볼 때 넘깁니다. */
        pos?: string;
    };
    /** 말머리 번호입니다. */
    headId?: number;
    /** `recommend`: 개념글, `notice`: 공지, `best`: 베스트 */
    filter?: "recommend" | "notice" | "best";
    /** 썸네일형 목록(`boardtype=I`)을 받습니다. */
    thumbnail?: boolean;
    /** 말머리 페이지네이션용 마지막 글 번호입니다. */
    lastHeadNum?: string;
    date?: string;
}

export interface ArticleReadOptions {
    /** 비밀글/권한글 비밀번호입니다. */
    password?: string;
    headId?: number;
}

/** 본문 블록입니다. 문자열은 일반 텍스트로 취급합니다. */
export type ArticleBlock =
    | string
    | { type: "text"; text: string }
    | { type: "html"; html: string }
    | { type: "image"; file: Blob }
    /** `dccons.insert()`의 `img_tag`와 디테일 번호입니다. */
    | { type: "dccon"; tag: string; detailIdx: number; packageIdx?: number };

export interface ArticleWriteOptions {
    subject: string;
    content: ArticleBlock[];
    /** 수정할 글 번호입니다. 있으면 수정 모드로 보냅니다. */
    articleNo?: number;
    headText?: { no: number; name: string };
    captcha?: CaptchaAnswer;
    adultCode?: string;
    /** `true`면 비밀글, 문자열이면 그 비밀번호로 잠근 비밀글입니다. */
    secret?: boolean | string;
    /** 자동 삭제 시간 코드입니다. */
    autoDeleteTime?: string;
    /** 매니저 고정글로 올립니다. */
    fix?: boolean;
    /** 갤러리 닉네임으로 씁니다. */
    useGalleryNickname?: boolean;
    /** `createPoll()`로 만든 투표 키입니다. */
    vote?: string;
    /** `createAiPoll()`로 만든 AI 투표 키입니다. */
    aiVote?: string;
    /** `uploads.movie()` 결과로 만든 동영상 데이터입니다. */
    movies?: string[];
    /** 수정 시 지울 첨부 이미지 번호입니다. */
    deleteFiles?: string[];
    /** 다른 갤러리 글을 퍼올 때(`pum`) 쓰는 정보입니다. */
    pum?: Fields;
    /** 글을 실제로 쓰지 않고 검증만 합니다(`mode=validate`). */
    validateOnly?: boolean;
}

export interface PollCreateOptions {
    title: string;
    items: string[];
    /** 항목 이미지입니다. `items`와 같은 순서입니다. */
    images?: (Blob | null)[];
    /** 복수 선택 허용 시 최대 선택 수입니다. */
    multiple?: number;
    /** 투표 전 결과 미리보기 허용 여부입니다. */
    preview?: boolean;
    /** 마감 시각 문자열입니다. 없으면 무기한입니다. */
    endDate?: string;
    /** 참여 권한 코드입니다. */
    permission?: string;
}

export interface AiPollCreateOptions {
    subject: string;
    memo: string;
    /** 수정 중인 글 번호입니다. */
    articleNo?: number;
    /** 퍼온 글(`pum`) 원본 정보입니다. */
    source?: { gallery: string; no: number };
    /** 복수 선택 허용 여부입니다. */
    multiple?: boolean;
    /** 참여 권한 코드입니다. */
    permission?: string;
    /** 마감 시각 문자열입니다. */
    endsAt?: string;
}

/**
 * 갤러리에 속하지 않는 게시글 API입니다. 목록/읽기/쓰기는 `client.gallery(id)`가 갖습니다.
 */
export class ArticleApi extends Api {
    /** 링크 미리보기(OG 태그)를 가져옵니다. (`oglink`) */
    async linkPreview(url: string): Promise<OgLink> {
        return this.post("OgLink", `${HOST.app}/api/oglink`, {url});
    }

    /** 내 글 이전(갤러리 이동) 정보를 조회합니다. (`my_transfer`) */
    async transferInfo(no: number): Promise<ArticleTransferResult> {
        return this.post("ArticleTransferResult", `${HOST.app}/api/my_transfer`, {
            confirm_id: this.requireLogin().userId,
            no
        });
    }

    /** 내 글 이전을 취소합니다. (`cancel_transfer`) */
    async cancelTransfer(no: number): Promise<ApiResult> {
        return this.post("ApiResult", `${HOST.app}/api/cancel_transfer`, {confirm_id: this.requireLogin().userId, no});
    }

    /** 투표를 종료합니다. (`m.dcinside.com/poll/finish`) */
    async finishPoll(conKey: string, poll: string, password?: string): Promise<PollFinishResult> {
        return this.post("PollFinishResult", `${HOST.mobile}/poll/finish`, {
            con_key: conKey,
            poll,
            pw: password
        }, {appId: false});
    }
}
