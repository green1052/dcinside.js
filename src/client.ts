import {AppApi} from "./api/app";
import {ArticleApi} from "./api/articles";
import {AutoImageApi} from "./api/auto-images";
import type {ApiContext} from "./api/context";
import {DCConApi} from "./api/dccons";
import {GalleryApi} from "./api/galleries";
import {Gallery} from "./api/gallery";
import {GallogApi} from "./api/gallog";
import {NotificationApi} from "./api/notifications";
import {SearchApi} from "./api/search";
import {UploadApi} from "./api/uploads";
import {UserApi} from "./api/user";
import {Auth, type DeviceCredentials, type LoginOptions, type LoginSession, type Session} from "./auth";
import {Http, type HttpOptions} from "./http";

export interface DCInsideOptions {
    http?: HttpOptions;
    /** `auth.exportCredentials()`로 저장해 둔 디바이스 인증 정보입니다. 발급 과정을 건너뜁니다. */
    credentials?: DeviceCredentials;
    /** 저장해 둔 세션입니다. */
    session?: Session;
}

/**
 * 디시인사이드 앱 API 클라이언트입니다.
 *
 * 만들 때는 네트워크 요청을 하지 않습니다. 첫 요청에서 `client_token`과 `app_id`를 발급하고
 * 이후 재사용합니다. `app_id`나 로그인 세션이 만료되면 자동으로 갱신해 한 번 다시 보냅니다.
 */
export class DCInside {
    readonly http: Http;
    readonly auth: Auth;
    readonly articles: ArticleApi;
    readonly galleries: GalleryApi;
    readonly gallog: GallogApi;
    readonly search: SearchApi;
    readonly notifications: NotificationApi;
    readonly user: UserApi;
    readonly dccons: DCConApi;
    readonly uploads: UploadApi;
    readonly autoImages: AutoImageApi;
    readonly app: AppApi;

    session: Session | null;
    private readonly ctx: ApiContext;
    private pendingRelogin: Promise<boolean> | null = null;

    constructor(options: DCInsideOptions = {}) {
        this.http = new Http(options.http);
        this.auth = new Auth(this.http);
        if (options.credentials) this.auth.importCredentials(options.credentials);
        this.session = options.session ?? null;

        this.http.context = {
            appId: () => this.auth.appId(),
            refreshAppId: () => this.auth.refreshAppId(),
            // 동시에 만료된 요청들이 로그인을 한 번만 하도록 합칩니다.
            relogin: () => (this.pendingRelogin ??= this.relogin().finally(() => (this.pendingRelogin = null)))
        };

        this.ctx = {http: this.http, auth: this.auth, session: () => this.session};
        this.articles = new ArticleApi(this.ctx);
        this.galleries = new GalleryApi(this.ctx);
        this.gallog = new GallogApi(this.ctx);
        this.search = new SearchApi(this.ctx);
        this.notifications = new NotificationApi(this.ctx);
        this.user = new UserApi(this.ctx);
        this.dccons = new DCConApi(this.ctx);
        this.uploads = new UploadApi(this.ctx);
        this.autoImages = new AutoImageApi(this.ctx);
        this.app = new AppApi(this.ctx);
    }

    /**
     * 갤러리 핸들입니다. 갤러리가 필요한 글/댓글/관리/알림/업로드 메서드는 여기서 부릅니다.
     * 만드는 데 네트워크 요청은 없습니다.
     */
    gallery(id: string): Gallery {
        return new Gallery(this.ctx, id);
    }

    /** 로그인하고 세션으로 씁니다. */
    async login(id: string, password: string, options?: LoginOptions): Promise<LoginSession> {
        const session = await this.auth.login(id, password, options);
        this.session = session;
        return session;
    }

    /** 익명(유동) 닉네임/비밀번호를 세션으로 씁니다. 네트워크 요청은 없습니다. */
    useAnonymous(nickname: string, password: string): this {
        this.session = {type: "anonymous", nickname, password};
        return this;
    }

    logout(): this {
        this.session = null;
        return this;
    }

    /** 저장된 아이디/비밀번호로 앱처럼 `login_quick` 재로그인합니다. 실패하면 `login_normal`로 한 번 더 시도합니다. */
    private async relogin(): Promise<boolean> {
        const session = this.session;
        if (session?.type !== "login") return false;
        this.session = await this.auth.login(session.id, session.password, {mode: "login_quick"})
            .catch(() => this.auth.login(session.id, session.password));
        return true;
    }
}
