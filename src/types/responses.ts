// 이 파일은 디시인사이드 공식 앱 5.3.40(100222)의 Gson 응답 모델에서 생성했습니다.
// 서버가 내려주는 키 이름을 그대로 쓰며, 모든 필드는 서버 사정에 따라 빠질 수 있어 optional입니다.

// ── 공통 ────────────────────────────────────────────────────────────────────

/** 앱 모델 `defpackage.fh4` */
export interface ApiResultGaCommentDelete {
    comment_type?: string;
    user_type?: string;
}

/** 앱 모델 `defpackage.o0a` */
export interface ApiResult {
    result?: string;
    cause?: string;
    carrier_vpn_ban?: boolean;
    msg?: string;
    word?: string;
    ga_comment_delete?: ApiResultGaCommentDelete;
    dna_block_index?: number[];
    bw_alert?: string;
}

// ── 인증 ────────────────────────────────────────────────────────────────────

/** 앱 모델 `defpackage.r86` */
export interface LoginResult {
    auth_change?: number;
    user_no?: string;
    user_id?: string;
    name?: string;
    stype?: string;
    is_adult?: number;
    is_dormancy?: string;
    is_otp?: string;
    otp_token?: string;
    is_bot?: boolean;
    result?: boolean;
    cause?: string;
    is_email?: string;
    pw_campaign?: number;
    mail_send?: string;
    is_gonick?: number;
    best_galler?: string;
    best_date?: string;
    is_security_code?: string;
}

// ── 게시글 ───────────────────────────────────────────────────────────────────

/** 앱 모델 `com.dcinside.app.response.MustRead` */
export interface MustRead {
    subject?: string;
    no?: number;
}

/** 앱 모델 `com.dcinside.app.model.ProfileInfo` */
export interface ProfileInfo {
    name?: string;
    value?: string;
}

/** 앱 모델 `com.dcinside.app.response.PostHead` */
export interface PostHead {
    no?: number;
    name?: string;
    level?: number;
    selected?: boolean;
    recomm_unused?: boolean;
    del_limit?: boolean;
}

/** 앱 모델 `com.dcinside.app.response.PostHeadPlaceHolder` */
export interface PostHeadPlaceHolder {
    no?: number;
    msg?: string;
}

/** 앱 모델 `com.dcinside.app.response.GalleryInfo` */
export interface GalleryInfo {
    use_auto_delete?: string;
    use_secret?: string;
    anonymous?: string;
    use_relation_no?: string;
    use_list_fix?: string;
    is_mini?: boolean;
    auto_refresh_enable?: boolean;
    use_ai_write?: boolean;
    gall_nickname?: string;
    capture_nickname?: string;
    allowWordFlag?: boolean;
    must_read?: MustRead;
    is_person?: boolean;
    is_prgall_certified?: boolean;
    prgall_profile?: ProfileInfo[];
    prgall_img?: string;
    realname_gall?: boolean;
    head_text_up_dt?: number;
    type?: string;
    use_realtime_best_exclusion?: boolean;
    adrop_context_ids?: string;
    category?: number;
    gall_title?: string;
    file_cnt?: number;
    file_size?: number;
    is_grant_major?: boolean;
    is_minor?: boolean;
    ser_total_page?: number;
    ser_pos?: string;
    no_write?: boolean;
    captcha?: boolean;
    code_count?: number;
    is_adult?: boolean;
    is_lady?: number;
    relation_gall?: Record<string, string>;
    notify_recent?: string;
    head_text?: PostHead[];
    placeholder?: PostHeadPlaceHolder[];
    managerskill?: boolean;
    managerSkill?: boolean;
    manager_alarm?: string;
    manager_situation?: string;
    minor_danger?: string;
    gall_state_grant?: string;
    membership?: boolean;
    total_member?: number;
    member_state?: number;
    member_join?: boolean;
    member_limit?: number;
    gall_hide?: boolean;
    profile_img?: string;
    member_grant?: number;
}

/** 앱 모델 `com.dcinside.app.response.PostItem` */
export interface PostItem {
    movie_icon?: string;
    realtime_chk?: string;
    realtime_l_chk?: string;
    realtime_color_icon?: boolean;
    adult_icon?: boolean;
    comment_memo?: string;
    comment_no?: number;
    img_no?: string;
    gall_name?: string;
    ai_icon?: boolean;
    spoiler?: string;
    is_spoiler_headtext?: boolean;
    headnum?: string;
    result?: string;
    cause?: string;
    subject?: string;
    name?: string;
    img_icon?: string;
    recommend?: number;
    voice_icon?: string;
    winnerta_icon?: string;
    recommend_icon?: string;
    hit_chk?: string;
    best_chk?: string;
    pum_chk?: string;
    hit?: number;
    user_id?: string;
    member_icon?: number;
    gallercon?: string;
    total_comment?: number;
    total_voice?: number;
    no?: number;
    date_time?: string;
    ip?: string;
    level?: string;
    notify_link?: string;
    headtext?: string;
    memo?: string;
    thumbnail?: string;
    auto_del?: boolean;
    poll_icon?: boolean;
    fixtop?: boolean;
    secret?: boolean;
    del_plan?: boolean;
}

/** 앱 모델 `defpackage.wd8` */
export interface ArticleListResponse {
    result?: string;
    cause?: string;
    gall_info?: GalleryInfo[];
    gall_list?: PostItem[];
    is_confirm_id?: boolean;
    refresh_join?: boolean;
    is_adult_keyword?: boolean;
    is_illegal_keyword?: boolean;
}

/** 앱 모델 `com.dcinside.app.model.OtherPost` */
export interface OtherPost {
    no?: number;
    subject?: string;
    ip?: string;
    name?: string;
    user_id?: string;
    spoiler?: string;
}

/** 앱 모델 `com.dcinside.app.model.PrevPost` */
export interface PrevPost extends OtherPost {
}

/** 앱 모델 `com.dcinside.app.model.NextPost` */
export interface NextPost extends OtherPost {
}

/** 앱 모델 `com.dcinside.app.model.PostInfo` */
export interface PostInfo {
    headid?: number;
    manager_situation?: string;
    member_grant?: number;
    board_del_scope?: number;
    board_modify_scope?: number;
    del_time?: string;
    auto_del_time?: string;
    anonymous?: string;
    view_secret?: boolean;
    use_auto_delete?: string;
    use_secret?: string;
    use_list_fix?: string;
    is_mini?: boolean;
    gall_hide?: boolean;
    membership?: boolean;
    best_galler_pop?: boolean;
    election_gall?: boolean;
    is_blocked?: boolean;
    gall_nickname?: string;
    capture_nickname?: string;
    spoiler?: string;
    galltitle?: string;
    is_spoiler_headtext?: boolean;
    subject?: string;
    is_person?: boolean;
    category?: number;
    prev_post?: PrevPost;
    no?: number;
    next_post?: NextPost;
    name?: string;
    realname_gall?: boolean;
    level?: string;
    is_manager_headtext?: boolean;
    is_minor?: boolean;
    profile_img?: string;
    member_icon?: number;
    prgall_img?: string;
    gallercon?: string;
    not_allowed_pum?: boolean;
    ip?: string;
    use_txtcon?: boolean;
    best_chk?: string;
    txtcon_target?: string;
    best_comid?: string;
    txtcon_limit?: string;
    best_comno?: number;
    adrop_context_ids?: string;
    total_comment?: number;
    img_chk?: string;
    recommend_chk?: string;
    winnerta_chk?: string;
    realtime_l_chk?: string;
    hit?: number;
    write_type?: string;
    user_id?: string;
    no_view?: boolean;
    no_comment?: boolean;
    comment_captcha?: boolean;
    comment_code_count?: number;
    recommend_captcha?: boolean;
    recommend_code_count?: number;
    recommend_captcha_type?: string;
    isNotice?: string;
    date_time?: string;
    head_text?: PostHead[];
}

/** 앱 모델 `com.dcinside.app.model.PumInfo` */
export interface PumInfo {
    gall_id?: string;
    gall_no?: string;
    gall_name?: string;
    gall_type?: string;
    subject?: string;
    user_id?: string;
    nickname?: string;
    hit_cnt?: number;
    recommend_cnt?: number;
    comment_cnt?: number;
    regdate?: string;
    gallercon?: string;
    ip?: string;
    delete_type?: string;
    member_icon?: string;
    memo?: string;
    thumb?: string;
    is_secret?: boolean;
    "data-rel1"?: string;
    "data-rel2"?: string;
    phash?: string;
    "data-banned"?: number;
}

/** 앱 모델 `defpackage.kn8.a` */
export interface ArticleViewResponseViewMain extends ApiResult {
    memo?: string;
    recommend?: number;
    recommend_member?: number;
    nonrecommend?: number;
    managerskill?: boolean;
    nonrecomm_use?: boolean;
    pum_cnt?: number;
    pum_info?: PumInfo;
    manager_block_img?: boolean;
}

/** 앱 모델 `defpackage.kn8` */
export interface ArticleViewResponse extends ApiResult {
    view_info?: PostInfo;
    view_main?: ArticleViewResponseViewMain;
    is_confirm_id?: boolean;
    refresh_join?: boolean;
    objection_url?: string;
}

/** 앱 모델 `com.dcinside.app.model.PostImage` */
export interface ArticleImage {
    result?: string;
    cause?: string;
    img?: string;
    img_clone?: string;
    name?: string;
}

/** 앱 모델 `com.dcinside.app.model.PostModify` */
export interface ArticleModifyInfo extends ApiResult {
    gall_id?: string;
    gall_no?: number;
    subject?: string;
    memo?: Record<string, string>[];
    file?: Record<string, string>[];
    file_cnt?: number;
    file_size?: number;
    head_text?: PostHead[];
    poll?: Record<string, string>[];
    aivote?: Record<string, string>[];
    movie?: Record<string, string>[];
    aiImg?: Record<string, string>[];
    fix?: boolean;
    secret?: boolean;
    auto_del_time?: string;
    use_ai_write?: boolean;
    is_manager_headtext?: boolean;
    headid?: number;
    use_realtime_best_exclusion?: boolean;
}

/** 앱 모델 `defpackage.p68` */
export interface ArticleDeleteResult {
    result?: boolean;
    cause?: string;
    del_limit?: number;
}

/** 앱 모델 `defpackage.y16` */
export interface ArticleVoteResult {
    result?: boolean;
    member?: string;
    cause?: string;
    add?: string;
    carrier_vpn_ban?: boolean;
}

/** 앱 모델 `com.dcinside.app.model.RelationData.Follow` */
export interface Follow {
    ko_name?: string;
    id?: string;
    minor?: boolean;
    mini?: boolean;
    gall_state?: string;
    is_new?: string;
    is_mutual?: boolean;
}

/** 앱 모델 `com.dcinside.app.model.RelationData.a` */
export interface RelatedGalleryArticlesGallery {
    fwingList?: Follow[];
    followingList?: Follow[];
}

/** 앱 모델 `com.dcinside.app.model.RelationData` */
export interface RelatedGalleryArticles {
    result?: string;
    cause?: string;
    total?: unknown[];
    gallery?: RelatedGalleryArticlesGallery[];
    dccon?: unknown[];
}

/** 앱 모델 `defpackage.ad7` */
export interface OgLink {
    result?: boolean;
    title?: string;
    description?: string;
    image?: string;
    domain?: string;
    targetHref?: string;
}

/** 앱 모델 `defpackage.tub` */
export interface ArticleTransferResultTransInfo {
    gallery_name?: string;
    memo?: string;
    thumb?: string;
    origin?: string;
    date?: string;
}

/** 앱 모델 `defpackage.vub` */
export interface ArticleTransferResult extends ApiResult {
    trans_info?: ArticleTransferResultTransInfo;
}

/** 앱 모델 `defpackage.wz9` */
export interface PollFinishResult {
    result?: string;
    msg?: string;
}

/** 앱 모델 `com.dcinside.app.model.AiPoll` */
export interface AiPoll extends ApiResult {
    key?: string;
    status?: string;
    frame?: string;
    title?: string;
    options?: string[];
    multi?: boolean;
    permission?: string;
    ends_at?: string;
}

// ── 댓글 ────────────────────────────────────────────────────────────────────

/** 앱 모델 `com.dcinside.app.model.Mention` */
export interface Mention {
    name?: string;
    target_no?: string;
    number?: string;
    ip?: string;
    is_user?: number;
}

/** 앱 모델 `com.dcinside.app.model.TconInfo` */
export interface TconInfo {
    bg_color?: string;
    font_color?: string;
}

/** 앱 모델 `com.dcinside.app.model.DoubleTconInfo` */
export interface DoubleTconInfo {
    type?: string;
    memo?: string;
    bg_color?: string;
    font_color?: string;
    dccon?: string;
    dccon_detail_idx?: string;
    dccon_mp4?: string;
}

/** 앱 모델 `defpackage.ot9` */
export interface CommentListResponseComment {
    name?: string;
    user_id?: string;
    member_icon?: number;
    gallercon?: string;
    comment_memo?: string;
    ipData?: string;
    voice?: string;
    dccon?: string;
    dccon_type?: string;
    dccon_detail_idx?: string;
    comment_no?: number;
    date_time?: string;
    level?: string;
    under_step?: boolean;
    is_delete_flag?: string;
    del_scope?: number;
    commentDel_scope?: boolean;
    modify_scope?: boolean;
    nonuser_num?: string;
    mention?: Mention;
    txtcon?: TconInfo;
    double_con?: DoubleTconInfo[];
    is_modified?: boolean;
    modify_remain?: number;
}

/** 앱 모델 `defpackage.qt9` */
export interface CommentListResponse {
    result?: string;
    cause?: string;
    total_comment?: number;
    total_page?: number;
    re_page?: string;
    comment_list?: CommentListResponseComment[];
    preview_list?: CommentListResponseComment[];
}

/** 앱 모델 `defpackage.on8` */
export interface CommentSearchResponseComment {
    no?: number;
}

/** 앱 모델 `defpackage.pn8` */
export interface CommentSearchResponse {
    result?: boolean;
    cause?: string;
    match_cnt?: number;
    comment_list?: CommentSearchResponseComment[];
}

/** 앱 모델 `defpackage.es1` */
export interface CommentModifyResult {
    result?: boolean;
    cause?: string;
    memo?: string;
    modify_remain?: number;
}

// ── 갤러리 ───────────────────────────────────────────────────────────────────

/** 앱 모델 `com.dcinside.app.model.ManagerItem` */
export interface ManagerItem {
    id?: string;
    name?: string;
    situation?: string;
}

/** 앱 모델 `com.dcinside.app.model.MiniInfo` */
export interface MiniInfo {
    gall_hide?: number;
    total_member?: number;
    member_limit?: number;
    list_scope?: string;
    view_scope?: string;
    write_scope?: string;
}

/** 앱 모델 `com.dcinside.app.model.ManagerRecordData` */
export interface ManagerRecordData {
    content?: string;
    date?: string;
    manager?: string;
}

/** 앱 모델 `com.dcinside.app.model.ManagerRecord` */
export interface ManagerRecord {
    history?: ManagerRecordData[];
}

/** 앱 모델 `com.dcinside.app.model.MinorInfo` */
export interface GalleryIntro extends ApiResult {
    id?: string;
    ko_name?: string;
    img?: string;
    mgallery_desc?: string;
    master_id?: string;
    master_name?: string;
    submanager?: ManagerItem[];
    create_dt?: string;
    new?: boolean;
    hot_state?: string;
    total_count?: string;
    cate_name?: string;
    mini?: MiniInfo;
    person?: ManagerRecord;
    entrust?: boolean;
}

/** 앱 모델 `defpackage.kf4` */
export interface PersonGalleryProfile extends ApiResult {
    profile?: ProfileInfo[];
}

/** 앱 모델 `defpackage.x3c` */
export interface UserGallogCount {
    result?: boolean;
    cause?: string;
    article_cnt?: number;
    reply_cnt?: number;
}

/** 앱 모델 `defpackage.al9` */
export interface GalleryRankInfoGallery {
    id?: string;
    rank?: number;
    new_post?: number;
}

/** 앱 모델 `defpackage.pm9` */
export interface GalleryRankInfo {
    result?: boolean;
    gallery_list?: GalleryRankInfoGallery[];
}

/** 앱 모델 `com.dcinside.app.model.MajorRanking` */
export interface MajorGalleryRanking {
    category?: string;
    link?: string;
    id?: string;
    rank_type?: string;
    rank?: number;
    num?: number;
    gall_state?: string;
}

/** 앱 모델 `com.dcinside.app.model.MinorRanking` */
export interface MinorGalleryRanking {
    ko_name?: string;
    link?: string;
    id?: string;
    rank_type?: string;
    rank_updown?: number;
    rank?: number;
    gall_state?: string;
    job?: string;
    job_detail?: string;
}

/** 앱 모델 `defpackage.q16` */
export interface RecommendArticle {
    thumb_img?: string;
    subject?: string;
    no?: string;
    ko_name?: string;
}

/** 앱 모델 `defpackage.ec6` */
export interface LiveBestArticle {
    id?: string;
    no?: number;
    gall_name?: string;
    title?: string;
    thumbnail?: string;
    comment?: number;
    is_top?: string;
    reg_time?: string;
    category?: string;
    hit?: number;
    gall_alias?: string;
    recommend?: number;
}

/** 앱 모델 `defpackage.fc6` */
export interface MainContent {
    hit?: LiveBestArticle[];
    new_gallery?: LiveBestArticle[];
    livebest?: LiveBestArticle[];
    bestfix?: LiveBestArticle[];
}

/** 앱 모델 `defpackage.fu5` */
export interface GalleryCategory {
    category_no?: number;
    category_name?: string;
}

/** 앱 모델 `defpackage.su5` */
export interface GalleryNameEntry {
    category?: number;
    name?: string;
    ko_name?: string;
    linkto?: string;
    depth?: string;
}

/** 앱 모델 `defpackage.v49` */
export interface PumGalleryInfo extends ApiResult {
    gall_info?: GalleryInfo;
}

/** 앱 모델 `defpackage.c59.a` */
export interface PumHistoryHistory {
    gall_id?: string;
    gall_no?: number;
    gall_name?: string;
    subject?: string;
    user_id?: string;
    nickname?: string;
    regdate?: string;
    gall_type?: string;
    member_icon?: string;
    gallercon?: string;
}

/** 앱 모델 `defpackage.c59` */
export interface PumHistory extends ApiResult {
    history?: PumHistoryHistory[];
}

// ── 관리 ────────────────────────────────────────────────────────────────────

/** 앱 모델 `defpackage.py4` */
export interface ManageHistoryResponseAvoid {
    nickname?: string;
    user_id?: string;
    ip?: string;
    avoid_hour?: string;
    reg_date?: string;
    manager_name?: string;
    manager_id?: string;
    subject_type?: string;
    reason?: string;
    subject?: string;
    type?: string;
    ip_user_avoid?: string;
}

/** 앱 모델 `defpackage.od6` */
export interface ManageHistoryResponse {
    result?: string;
    cause?: string;
    avoid_open?: boolean;
    delete_open?: boolean;
    setting_open?: boolean;
    avoid_list?: ManageHistoryResponseAvoid[];
    avoid_count?: number;
    avoid_days?: number;
    category?: string;
}

/** 앱 모델 `defpackage.qe6.a` */
export interface ManagerInfoEntrustMember {
    no?: number;
    subject?: string;
}

/** 앱 모델 `defpackage.qe6` */
export interface ManagerInfo extends ApiResult {
    master_id?: string;
    master_name?: string;
    situation?: string;
    dday?: number;
    resign_reason?: string;
    create_dt?: string;
    up_dt?: string;
    submanager?: ManagerItem[];
    entrust_member?: ManagerInfoEntrustMember[];
    request?: boolean;
}

/** 앱 모델 `defpackage.se6` */
export interface ManagerAppointResult extends ApiResult {
    reason?: string;
    code?: string;
}

/** 앱 모델 `defpackage.oe6` */
export interface ManagerEntrustResult extends ApiResult {
    data?: ManagerAppointResult[];
}

/** 앱 모델 `defpackage.iu6` */
export interface ManagerActionResult extends ApiResult {
    state?: string;
}

// ── 검색 ────────────────────────────────────────────────────────────────────

/** 앱 모델 `defpackage.zqb.a` */
export interface SearchResponseInfo {
    total_page?: number;
    type?: string;
}

/** 앱 모델 `defpackage.zqb.b` */
export interface SearchResponseGall {
    title?: string;
    content?: string;
    id?: string;
    no?: number;
    regdate?: string;
    url?: string;
    gall_name?: string;
    gall_state?: string;
    thumbnail?: string;
    is_adult?: number;
    play_cnt?: number;
    play_time?: number;
    rank?: number;
    gall_type?: string;
    member_cnt?: number;
    new_post?: number;
    total_post?: number;
    profile_img?: string;
    verify?: string;
    info?: string;
}

/** 앱 모델 `defpackage.zqb` */
export interface SearchResponse {
    result?: string;
    cause?: string;
    info?: SearchResponseInfo[];
    gall_list?: SearchResponseGall[];
    recomm_list?: SearchResponseGall[];
    list?: SearchResponseGall[];
    board?: SearchResponseGall[];
    wiki?: SearchResponseGall[];
    movie?: SearchResponseGall[];
    is_adult_keyword?: boolean;
    is_illegal_keyword?: boolean;
    gall_cnt?: number;
    allowFlag?: boolean;
}

// ── 알림 ────────────────────────────────────────────────────────────────────

/** 앱 모델 `defpackage.wa7.a` */
export interface AlarmMessageListList {
    idx?: string;
    title?: string;
    message?: string;
    gallery_id?: string;
    content_no?: string;
    comment_content?: string;
    writer_nick?: string;
    alarm_type?: string;
    gall_ko_name?: string;
    comment_cnt?: number;
    regdate?: string;
    type?: string;
    user_id?: string;
    ip?: string;
    comment_nick?: string;
    comment_no?: number;
}

/** 앱 모델 `defpackage.wa7` */
export interface AlarmMessageList {
    lists?: AlarmMessageListList[];
}

/** 앱 모델 `defpackage.ag8` */
export interface ArticleAlarmConfig {
    self_article?: boolean;
    article?: boolean;
    user?: boolean;
}

/** 앱 모델 `defpackage.a79.c` */
export interface KeywordAlarmSubscriptionsListsUser {
    user_id?: string;
    nickname?: string;
}

/** 앱 모델 `defpackage.a79.a` */
export interface KeywordAlarmSubscriptionsLists {
    id?: string;
    ko_name?: string;
    keyword?: string[];
    idx?: number;
    content_no?: string;
    title?: string;
    nickname?: string;
    reg_date?: string;
    article_type?: string;
    comment_no?: string;
    type?: string;
    user?: KeywordAlarmSubscriptionsListsUser[];
}

/** 앱 모델 `defpackage.a79` */
export interface KeywordAlarmSubscriptions {
    lists?: Record<string, KeywordAlarmSubscriptionsLists>;
    total?: number;
}

/** 앱 모델 `defpackage.a79.b` */
export interface AlarmSubscriptions {
    lists?: KeywordAlarmSubscriptionsLists[];
    total?: number;
}

/** 앱 모델 `defpackage.y69` */
export interface AlarmSetting {
    use_yn?: number;
    keyword?: number;
    keyword_cnt?: number;
    recomm?: number;
    recomm_cnt?: number;
    attention?: number;
    article_cnt?: number;
    activity?: number;
    notify?: number;
    notify_cnt?: number;
    user?: number;
    user_cnt?: number;
    recomm_article?: number;
    pum?: number;
    guestbook?: number;
    img_comment?: number;
}

/** 앱 모델 `defpackage.te6` */
export interface MinorNotificationResponseDataAppoint {
    id?: string;
    Is_adult?: string;
    Is_sex?: string;
    ko_name?: string;
    reg_dt?: string;
    status?: string;
}

/** 앱 모델 `defpackage.ue6` */
export interface MinorNotificationResponseDataBefired {
    id?: string;
    memo?: string;
    no?: number;
    reg_dt?: string;
}

/** 앱 모델 `defpackage.ve6` */
export interface MinorNotificationResponseData {
    appoint?: MinorNotificationResponseDataAppoint[];
    befired?: MinorNotificationResponseDataBefired[];
}

/** 앱 모델 `defpackage.kf6` */
export interface MinorNotificationResponse extends ApiResult {
    data?: MinorNotificationResponseData;
}

// ── 사용자 ───────────────────────────────────────────────────────────────────

/** 앱 모델 `defpackage.pv3` */
export interface MyGalleryResponseMygall {
    gall_id?: string;
    gall_koname?: string;
    gall_hide?: number;
    is_mini?: boolean;
    is_person?: boolean;
}

/** 앱 모델 `defpackage.qv3` */
export interface MyGalleryResponse extends ApiResult {
    mygall?: MyGalleryResponseMygall[];
    favori?: MyGalleryResponseMygall[];
}

/** 앱 모델 `defpackage.pe6` */
export interface ManagedGalleryMymanage {
    gall_id?: string;
    gall_koname?: string;
    gall_type?: string;
    manager_type?: string;
    gall_hide?: number;
    transfer?: string;
}

/** 앱 모델 `defpackage.nd6` */
export interface ManagedGallery extends ApiResult {
    mymanageList?: ManagedGalleryMymanage[];
}

/** 앱 모델 `defpackage.k37` */
export interface JoinedMiniGalleries extends ApiResult {
    myjoinmini_in?: MyGalleryResponseMygall[];
    myjoinmini_hold?: MyGalleryResponseMygall[];
    myjoinmini_out?: MyGalleryResponseMygall[];
}

/** 앱 모델 `defpackage.kt5` */
export interface MiniGalleryJoinResponse extends ApiResult {
    join_question?: string;
}

/** 앱 모델 `defpackage.lt5` */
export interface MiniGalleryJoinConfirmResult extends ApiResult {
    status?: string;
}

/** 앱 모델 `defpackage.lu0` */
export interface HitconSettingResult {
    result?: string;
    cause?: string;
    best_galler?: string;
}

/** 앱 모델 `com.dcinside.app.response.ScrapFolder` */
export interface ScrapFolder {
    no?: number;
    name?: string;
}

/** 앱 모델 `defpackage.l9a` */
export interface ScrapFolderList {
    result?: boolean;
    cause?: string;
    folder_list?: ScrapFolder[];
}

/** 앱 모델 `defpackage.laa` */
export interface ScrapFolderResult {
    result?: boolean;
    cause?: string;
}

/** 앱 모델 `defpackage.jaa` */
export interface ScrapShareResult {
    result?: string;
    cause?: string;
    isScrap?: boolean;
    recent_folder?: number;
    recent_name?: string;
    folder?: ScrapFolder[];
}

/** 앱 모델 `defpackage.baa` */
export interface ScrapShareMultiResult {
    result?: boolean;
    cause?: string;
    scrap?: number[];
    folder?: ScrapFolder[];
}

// ── 디시콘 ───────────────────────────────────────────────────────────────────

/** 앱 모델 `defpackage.vd2` */
export interface DCConListResponseTab {
    package_idx?: number;
    title?: string;
    img?: string;
}

/** 앱 모델 `defpackage.td2` */
export interface DCConItem extends ApiResult {
    detail_idx?: number;
    package_idx?: number;
    title?: string;
    img?: string;
    fav?: number;
    use?: boolean;
}

/** 앱 모델 `defpackage.ud2` */
export interface DCConListResponse {
    result?: string;
    cause?: string;
    tab?: DCConListResponseTab[];
    list?: DCConItem[][];
    hasFav?: boolean;
}

/** 앱 모델 `defpackage.od2.b` */
export interface DCConPackageDetailInfo {
    package_idx?: string;
    main_img?: string;
    title?: string;
    description?: string;
    mandu?: string;
    get_state?: string;
    seller_name?: string;
    reg_date?: string;
}

/** 앱 모델 `defpackage.od2.a` */
export interface DCConPackageDetailDetail {
    img?: string;
}

/** 앱 모델 `defpackage.od2` */
export interface DCConPackageDetail {
    result?: boolean;
    cause?: string;
    info?: DCConPackageDetailInfo[];
    detail?: DCConPackageDetailDetail[];
}

/** 앱 모델 `defpackage.gf2` */
export interface DCConBuyResult extends ApiResult {
    code?: string;
}

/** 앱 모델 `defpackage.pe2` */
export interface DCConInsertResult extends ApiResult {
    img_src?: string;
    alt?: string;
    img_tag?: string;
}

/** 앱 모델 `defpackage.hk2` */
export interface DCConSettingList extends ApiResult {
    use_list?: DCConItem[];
    unuse_list?: DCConItem[];
}

/** 앱 모델 `com.dcinside.app.model.BigDcconResult` */
export interface BigDCConResult {
    result?: boolean;
    expire?: number;
    article_limit?: number;
    comment_limit?: number;
    day_limit?: number;
    article_cnt?: number;
    comment_cnt?: number;
    result_status?: string;
    cause?: string;
}

/** 앱 모델 `defpackage.gk2` */
export interface DCConFolderResult {
    result?: string;
    cause?: string;
    message?: string;
}

/** 앱 모델 `defpackage.qd2` */
export interface DCConFolderListTab {
    name?: string;
    hide?: number;
}

/** 앱 모델 `defpackage.rd2` */
export interface DCConFolderList {
    result?: string;
    cause?: string;
    tab?: DCConFolderListTab[];
    list?: DCConItem[][];
}

/** 앱 모델 `defpackage.ok2` */
export interface DCConSearchResult {
    result?: string;
    cause?: string;
    tab?: DCConListResponseTab[];
    list?: DCConItem[];
}

// ── 업로드 ───────────────────────────────────────────────────────────────────

/** 앱 모델 `com.dcinside.app.model.VideoUploadResult` */
export interface VideoUploadResult {
    msg?: string;
    file_no?: string;
    thum_url_arr?: string[];
    width?: number;
    height?: number;
}

/** 앱 모델 `com.dcinside.app.model.VideoInfoUploadResult` */
export interface VideoInfoResult {
    result?: string;
    cause?: string;
    mv_token?: string;
    mv_no?: string;
}

/** 앱 모델 `defpackage.qmc` */
export interface VoiceDownloadResult {
    result?: boolean;
    cause?: string;
    download?: string;
    gall?: string;
    name?: string;
    title?: string;
}

// ── 자동짤 ───────────────────────────────────────────────────────────────────

/** 앱 모델 `com.dcinside.app.settings.image.model.AutoImage` */
export interface AutoImage {
    thumb?: string;
    idx?: number;
    img?: string;
    extension?: string;
}

/** 앱 모델 `defpackage.mf0` */
export interface AutoImageList extends ApiResult {
    id?: string;
    ko_name?: string;
    random?: string;
    use?: string;
    main_image?: number;
    imgInfo?: AutoImage[];
}

/** 앱 모델 `defpackage.rf0` */
export interface AutoImageSettingResult extends ApiResult {
    gallery_id?: string;
    main_image?: number;
    random?: string;
    use?: string;
}

/** 앱 모델 `defpackage.ii4` */
export interface AutoImageGalleryListImgInfo {
    id?: string;
    ko_name?: string;
    random?: string;
    use?: string;
    main_image?: number;
    images?: AutoImage[];
}

/** 앱 모델 `defpackage.ji4` */
export interface AutoImageGalleryList extends ApiResult {
    imgInfo?: AutoImageGalleryListImgInfo[];
}

/** 앱 모델 `defpackage.e37` */
export interface AutoImageUploadResult extends ApiResult {
    imgInfo?: AutoImage[];
}

// ── 앱 ─────────────────────────────────────────────────────────────────────

/** 앱 모델 `defpackage.s4` */
export interface AppCheck {
    result?: boolean;
    cause?: string;
    ver?: string;
    notice?: boolean;
    notice_update?: boolean;
    gall_id?: string;
    date?: string;
    force?: boolean;
}

/** 앱 모델 `defpackage.d3c` */
export interface AppUpdateNotice {
    ver?: string;
    notice?: string;
}

/** 앱 모델 `defpackage.na7` */
export interface AppNotice {
    notice?: string;
    memo2?: string;
}

/** `Http`의 `as` 옵션에 쓰는 응답 이름과 타입입니다. */
export interface ResponseMap {
    ApiResult: ApiResult;
    LoginResult: LoginResult;
    ArticleListResponse: ArticleListResponse;
    ArticleViewResponse: ArticleViewResponse;
    ArticleImage: ArticleImage;
    ArticleModifyInfo: ArticleModifyInfo;
    ArticleDeleteResult: ArticleDeleteResult;
    ArticleVoteResult: ArticleVoteResult;
    RelatedGalleryArticles: RelatedGalleryArticles;
    OgLink: OgLink;
    ArticleTransferResult: ArticleTransferResult;
    PollFinishResult: PollFinishResult;
    AiPoll: AiPoll;
    CommentListResponse: CommentListResponse;
    CommentSearchResponse: CommentSearchResponse;
    CommentModifyResult: CommentModifyResult;
    GalleryIntro: GalleryIntro;
    PersonGalleryProfile: PersonGalleryProfile;
    UserGallogCount: UserGallogCount;
    GalleryRankInfo: GalleryRankInfo;
    MajorGalleryRanking: MajorGalleryRanking;
    MinorGalleryRanking: MinorGalleryRanking;
    RecommendArticle: RecommendArticle;
    MainContent: MainContent;
    LiveBestArticle: LiveBestArticle;
    GalleryCategory: GalleryCategory;
    GalleryNameEntry: GalleryNameEntry;
    PumGalleryInfo: PumGalleryInfo;
    PumHistory: PumHistory;
    ManageHistoryResponse: ManageHistoryResponse;
    ManagerInfo: ManagerInfo;
    ManagerEntrustResult: ManagerEntrustResult;
    ManagerAppointResult: ManagerAppointResult;
    ManagerActionResult: ManagerActionResult;
    SearchResponse: SearchResponse;
    AlarmMessageList: AlarmMessageList;
    ArticleAlarmConfig: ArticleAlarmConfig;
    KeywordAlarmSubscriptions: KeywordAlarmSubscriptions;
    AlarmSubscriptions: AlarmSubscriptions;
    AlarmSetting: AlarmSetting;
    MinorNotificationResponse: MinorNotificationResponse;
    MyGalleryResponse: MyGalleryResponse;
    ManagedGallery: ManagedGallery;
    JoinedMiniGalleries: JoinedMiniGalleries;
    MiniGalleryJoinResponse: MiniGalleryJoinResponse;
    MiniGalleryJoinConfirmResult: MiniGalleryJoinConfirmResult;
    HitconSettingResult: HitconSettingResult;
    ScrapFolderList: ScrapFolderList;
    ScrapFolderResult: ScrapFolderResult;
    ScrapShareResult: ScrapShareResult;
    ScrapShareMultiResult: ScrapShareMultiResult;
    DCConListResponse: DCConListResponse;
    DCConItem: DCConItem;
    DCConPackageDetail: DCConPackageDetail;
    DCConBuyResult: DCConBuyResult;
    DCConInsertResult: DCConInsertResult;
    DCConSettingList: DCConSettingList;
    BigDCConResult: BigDCConResult;
    DCConFolderResult: DCConFolderResult;
    DCConFolderList: DCConFolderList;
    DCConSearchResult: DCConSearchResult;
    VideoUploadResult: VideoUploadResult;
    VideoInfoResult: VideoInfoResult;
    VoiceDownloadResult: VoiceDownloadResult;
    AutoImageList: AutoImageList;
    AutoImageSettingResult: AutoImageSettingResult;
    AutoImageGalleryList: AutoImageGalleryList;
    AutoImageUploadResult: AutoImageUploadResult;
    AppCheck: AppCheck;
    AppUpdateNotice: AppUpdateNotice;
    AppNotice: AppNotice;
}
