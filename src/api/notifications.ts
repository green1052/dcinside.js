import {HOST} from "../constants";
import type {Fields, ResponseName} from "../http";
import type {
    AlarmMessageList,
    AlarmSetting,
    AlarmSubscriptions,
    ApiResult,
    ArticleAlarmConfig,
    KeywordAlarmSubscriptions,
    MinorNotificationResponse,
    ResponseMap
} from "../types/responses";
import {indexed} from "../util";
import {Api, type ApiContext} from "./context";

/** `I`: 내 글/댓글 알림, `U`: 구독한 글 알림 */
export type AlarmType = "I" | "U";

/** 알림 설정입니다. 각 값은 `1`(켜기)/`0`(끄기)입니다. 생략한 항목은 바꾸지 않습니다. */
export type AlarmSettingUpdate = Partial<Record<
    "use_yn" | "keyword" | "attention" | "recomm" | "activity" | "notify" | "user" | "recomm_article" | "pum" | "guestbook" | "img_comment",
    0 | 1
>>;

const ALARM = `${HOST.app}/api/alarm`;

/** 앱처럼 알림 요청에 `client_id`를 붙입니다. */
abstract class AlarmApi extends Api {
    protected async alarmGet<K extends ResponseName>(as: K, path: string, query: Fields): Promise<ResponseMap[K]> {
        return this.get(as, `${ALARM}/${path}`, {client_id: await this.clientToken(), ...query});
    }

    protected async alarmPost<K extends ResponseName>(as: K, path: string, fields: Fields): Promise<ResponseMap[K]> {
        return this.post(as, `${ALARM}/${path}`, {client_id: await this.clientToken(), ...fields});
    }
}

/**
 * 푸시 알림 API입니다. 이 기기(`client_token`) 기준으로 동작하며, 앱처럼 `client_id`로 보냅니다.
 * 갤러리 단위 구독은 `client.gallery(id).notifications`에 있습니다.
 */
export class NotificationApi extends AlarmApi {
    /** 알림함 목록입니다. (`alarm/message`) */
    async messages(type: AlarmType = "I", page = 1): Promise<AlarmMessageList> {
        return this.alarmGet("AlarmMessageList", "message", {type, page});
    }

    /** 빈 페이지가 나올 때까지 알림함을 순회합니다. */
    async* messagePages(type: AlarmType = "I", page = 1): AsyncGenerator<AlarmMessageList> {
        let previous: string | undefined;
        for (; ; page++) {
            const result = await this.messages(type, page);
            const first = result.lists?.[0]?.idx;
            if (first === undefined || first === previous) return;
            previous = first;
            yield result;
        }
    }

    /** 알림을 지웁니다. `idx`는 `messages()` 항목의 `idx`입니다. (`alarm/del_message`) */
    async deleteMessages(idx: string[]): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "del_message", indexed("del_message", idx));
    }

    /** 알림함을 비웁니다. (`alarm/del_all_message`) */
    async deleteAllMessages(): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "del_all_message", {});
    }

    /** 지운 알림을 되살립니다. `data`는 앱이 저장해 둔 복원 데이터(JSON)입니다. (`alarm/restore`) */
    async restoreMessages(data: unknown): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "restore", {
            restore_type: "del_restore",
            restore_data: JSON.stringify(data)
        });
    }

    /** 알림 설정입니다. (`alarm/setting`) */
    async settings(): Promise<AlarmSetting> {
        return this.alarmGet("AlarmSetting", "setting", {});
    }

    /** 알림 설정을 바꿉니다. */
    async updateSettings(settings: AlarmSettingUpdate): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "setting", settings);
    }

    /** 구독 중인 글 목록입니다. (`alarm/article`) */
    async articles(options: { type?: AlarmType } = {}): Promise<AlarmSubscriptions> {
        return this.alarmGet("AlarmSubscriptions", "article", {type: options.type});
    }

    /** 개념글 알림 갤러리 목록입니다. (`alarm/recomm`) */
    async recommends(): Promise<AlarmSubscriptions> {
        return this.alarmGet("AlarmSubscriptions", "recomm", {});
    }

    /** 공지 알림 갤러리 목록입니다. (`alarm/notify`) */
    async notices(): Promise<AlarmSubscriptions> {
        return this.alarmGet("AlarmSubscriptions", "notify", {});
    }
}

/** 갤러리에 묶인 알림 API입니다. `client.gallery(id).notifications`로 접근합니다. */
export class GalleryNotificationApi extends AlarmApi {
    constructor(ctx: ApiContext, readonly id: string) {
        super(ctx);
    }

    /** 특정 글 알림 수신 여부를 바꿉니다. (`alarm/receive`) */
    async setReceive(no: number, receive: boolean): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "receive", {id: this.id, no, receive});
    }

    /** 글의 알림 구독 상태입니다. (`alarm/get_article_config`) */
    async articleConfig(no: number, user?: string): Promise<ArticleAlarmConfig> {
        return this.alarmGet("ArticleAlarmConfig", "get_article_config", {id: this.id, no, user});
    }

    /** 이 갤러리의 구독 중인 글 목록입니다. (`alarm/article`) */
    async articles(options: { type?: AlarmType } = {}): Promise<AlarmSubscriptions> {
        return this.alarmGet("AlarmSubscriptions", "article", {type: options.type, id: this.id});
    }

    /** 글 알림을 구독합니다. */
    async subscribeArticle(input: {
        no: number;
        galleryName: string;
        nickname: string;
        subject: string;
        writeTime?: string
    }): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "article", {
            id: this.id,
            no: input.no,
            ko_name: input.galleryName,
            nickname: input.nickname,
            subject: input.subject,
            write_time: input.writeTime
        });
    }

    /** 글 알림 구독을 끊습니다. */
    async unsubscribeArticle(no: number): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "del_article", {article_type: "A", type: "U", id: this.id, no});
    }

    /** 이 갤러리의 구독 중인 이용자 목록입니다. (`alarm/user`) */
    async users(): Promise<AlarmSubscriptions> {
        return this.alarmGet("AlarmSubscriptions", "user", {id: this.id});
    }

    /** 이 갤러리의 이용자 새 글 알림을 구독합니다. */
    async subscribeUser(input: {
        galleryName?: string;
        userId: string;
        nickname?: string
    }): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "user", {
            id: this.id,
            ko_name: input.galleryName,
            user_id: input.userId,
            nickname: input.nickname
        });
    }

    async unsubscribeUser(userId: string): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "del_user", {id: this.id, user_id: userId});
    }

    /** 이 갤러리의 키워드 알림 목록입니다. (`alarm/keyword`) */
    async keywords(): Promise<KeywordAlarmSubscriptions> {
        return this.alarmGet("KeywordAlarmSubscriptions", "keyword", {id: this.id});
    }

    async subscribeKeyword(keyword: string, galleryName?: string): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "keyword", {keyword, id: this.id, ko_name: galleryName});
    }

    async unsubscribeKeyword(keyword: string, galleryName?: string): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "del_keyword", {keyword, id: this.id, ko_name: galleryName});
    }

    /** 이 갤러리의 키워드 알림을 모두 끊습니다. */
    async unsubscribeAllKeywords(): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "del_keyword_all", {id: this.id});
    }

    async subscribeRecommend(galleryName?: string): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "recomm", {id: this.id, ko_name: galleryName});
    }

    async unsubscribeRecommend(galleryName?: string): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "del_recomm", {id: this.id, ko_name: galleryName});
    }

    async subscribeNotice(galleryName?: string): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "notify", {id: this.id, ko_name: galleryName});
    }

    async unsubscribeNotice(galleryName?: string): Promise<ApiResult> {
        return this.alarmPost("ApiResult", "del_notify", {id: this.id, ko_name: galleryName});
    }

    /** 댓글 알림을 켭니다. 앱은 `comment_del.php`에 `mode=comment_noti`로 보냅니다. 끄는 API는 없습니다. */
    async subscribeComment(no: number, commentNo: number): Promise<ApiResult> {
        return this.post("ApiResult", `${HOST.app}/api/comment_del.php`, {
            user_id: this.userId,
            client_token: await this.clientToken(),
            id: this.id,
            no,
            board_id: "",
            mode: "comment_noti",
            best_chk: "N",
            best_comno: 0,
            comment_no: commentNo
        });
    }

    /** 마이너 갤러리 매니저 관련 알림(임명/해임)입니다. (`alarm/minor-notification`) */
    async minorNotification(): Promise<MinorNotificationResponse> {
        return this.post("MinorNotificationResponse", `${HOST.app}/alarm/minor-notification`, {
            id: this.id,
            confirm_id: this.requireLogin().userId
        });
    }

    /** 마이너 갤러리 알림을 확인 처리합니다. (`alarm/minor-notificationconfirm`) */
    async confirmMinorNotification(no: number): Promise<ApiResult> {
        return this.post("ApiResult", `${HOST.app}/alarm/minor-notificationconfirm`, {
            id: this.id,
            confirm_id: this.requireLogin().userId,
            no
        });
    }
}
