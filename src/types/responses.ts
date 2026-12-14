export interface ApiResultGaCommentDelete {comment_type?: string; user_type?: string;}
export interface ApiResult {result?: string; cause?: string; carrier_vpn_ban?: boolean; msg?: string; word?: string; ga_comment_delete?: ApiResultGaCommentDelete; dna_block_index?: number[]; bw_alert?: string;}
export interface LoginResult {auth_change?: number; user_no?: string; user_id?: string; name?: string; stype?: string; is_adult?: number; is_dormancy?: string; is_otp?: string; otp_token?: string; is_bot?: boolean; result?: boolean; cause?: string; is_email?: string; pw_campaign?: number; mail_send?: string; is_gonick?: number; best_galler?: string; best_date?: string; is_security_code?: string;}
export interface MustRead {subject?: string; no?: number;}
export interface ProfileInfo {name?: string; value?: string;}
export interface PostHead {no?: number; name?: string; level?: number; selected?: boolean; recomm_unused?: boolean; del_limit?: boolean;}
export interface PostHeadPlaceHolder {no?: number; msg?: string;}
export interface GalleryInfo {use_auto_delete?: string; use_secret?: string; anonymous?: string; use_relation_no?: string; use_list_fix?: string; is_mini?: boolean; auto_refresh_enable?: boolean; use_ai_write?: boolean; gall_nickname?: string; capture_nickname?: string; allowWordFlag?: boolean; must_read?: MustRead; is_person?: boolean; is_prgall_certified?: boolean; prgall_profile?: ProfileInfo[]; prgall_img?: string; realname_gall?: boolean; head_text_up_dt?: number; type?: string; use_realtime_best_exclusion?: boolean; adrop_context_ids?: string; category?: number; gall_title?: string; file_cnt?: number; file_size?: number; is_grant_major?: boolean; is_minor?: boolean; ser_total_page?: number; ser_pos?: string; no_write?: boolean; captcha?: boolean; code_count?: number; is_adult?: boolean; is_lady?: number; relation_gall?: Record<string, string>; notify_recent?: string; head_text?: PostHead[]; placeholder?: PostHeadPlaceHolder[]; managerskill?: boolean; managerSkill?: boolean; manager_alarm?: string; manager_situation?: string; minor_danger?: string; gall_state_grant?: string; membership?: boolean; total_member?: number; member_state?: number; member_join?: boolean; member_limit?: number; gall_hide?: boolean; profile_img?: string; member_grant?: number;}
export interface PostItem {movie_icon?: string; realtime_chk?: string; realtime_l_chk?: string; realtime_color_icon?: boolean; adult_icon?: boolean; comment_memo?: string; comment_no?: number; img_no?: string; gall_name?: string; ai_icon?: boolean; spoiler?: string; is_spoiler_headtext?: boolean; headnum?: string; result?: string; cause?: string; subject?: string; name?: string; img_icon?: string; recommend?: number; voice_icon?: string; winnerta_icon?: string; recommend_icon?: string; hit_chk?: string; best_chk?: string; pum_chk?: string; hit?: number; user_id?: string; member_icon?: number; gallercon?: string; total_comment?: number; total_voice?: number; no?: number; date_time?: string; ip?: string; level?: string; notify_link?: string; headtext?: string; memo?: string; thumbnail?: string; auto_del?: boolean; poll_icon?: boolean; fixtop?: boolean; secret?: boolean; del_plan?: boolean;}
export interface ArticleListResponse {result?: string; cause?: string; gall_info?: GalleryInfo[]; gall_list?: PostItem[]; is_confirm_id?: boolean; refresh_join?: boolean; is_adult_keyword?: boolean; is_illegal_keyword?: boolean;}
export interface OtherPost {no?: number; subject?: string; ip?: string; name?: string; user_id?: string; spoiler?: string;}
export interface PrevPost extends OtherPost {}
export interface NextPost extends OtherPost {}
export interface PostInfo {headid?: number; manager_situation?: string; member_grant?: number; board_del_scope?: number; board_modify_scope?: number; del_time?: string; auto_del_time?: string; anonymous?: string; view_secret?: boolean; use_auto_delete?: string; use_secret?: string; use_list_fix?: string; is_mini?: boolean; gall_hide?: boolean; membership?: boolean; best_galler_pop?: boolean; election_gall?: boolean; is_blocked?: boolean; gall_nickname?: string; capture_nickname?: string; spoiler?: string; galltitle?: string; is_spoiler_headtext?: boolean; subject?: string; is_person?: boolean; category?: number; prev_post?: PrevPost; no?: number; next_post?: NextPost; name?: string; realname_gall?: boolean; level?: string; is_manager_headtext?: boolean; is_minor?: boolean; profile_img?: string; member_icon?: number; prgall_img?: string; gallercon?: string; not_allowed_pum?: boolean; ip?: string; use_txtcon?: boolean; best_chk?: string; txtcon_target?: string; best_comid?: string; txtcon_limit?: string; best_comno?: number; adrop_context_ids?: string; total_comment?: number; img_chk?: string; recommend_chk?: string; winnerta_chk?: string; realtime_l_chk?: string; hit?: number; write_type?: string; user_id?: string; no_view?: boolean; no_comment?: boolean; comment_captcha?: boolean; comment_code_count?: number; recommend_captcha?: boolean; recommend_code_count?: number; recommend_captcha_type?: string; isNotice?: string; date_time?: string; head_text?: PostHead[];}
export interface PumInfo {gall_id?: string; gall_no?: string; gall_name?: string; gall_type?: string; subject?: string; user_id?: string; nickname?: string; hit_cnt?: number; recommend_cnt?: number; comment_cnt?: number; regdate?: string; gallercon?: string; ip?: string; delete_type?: string; member_icon?: string; memo?: string; thumb?: string; is_secret?: boolean; "data-rel1"?: string; "data-rel2"?: string; phash?: string; "data-banned"?: number;}
export interface ArticleViewResponseViewMain extends ApiResult {memo?: string; recommend?: number; recommend_member?: number; nonrecommend?: number; managerskill?: boolean; nonrecomm_use?: boolean; pum_cnt?: number; pum_info?: PumInfo; manager_block_img?: boolean;}
export interface ArticleViewResponse extends ApiResult {view_info?: PostInfo; view_main?: ArticleViewResponseViewMain; is_confirm_id?: boolean; refresh_join?: boolean; objection_url?: string;}
export interface ArticleImage {result?: string; cause?: string; img?: string; img_clone?: string; name?: string;}
export interface ArticleModifyInfo extends ApiResult {gall_id?: string; gall_no?: number; subject?: string; memo?: Record<string, string>[]; file?: Record<string, string>[]; file_cnt?: number; file_size?: number; head_text?: PostHead[]; poll?: Record<string, string>[]; aivote?: Record<string, string>[]; movie?: Record<string, string>[]; aiImg?: Record<string, string>[]; fix?: boolean; secret?: boolean; auto_del_time?: string; use_ai_write?: boolean; is_manager_headtext?: boolean; headid?: number; use_realtime_best_exclusion?: boolean;}
export interface ArticleDeleteResult {result?: boolean; cause?: string; del_limit?: number;}
export interface ArticleVoteResult {result?: boolean; member?: string; cause?: string; add?: string; carrier_vpn_ban?: boolean;}
export interface Follow {ko_name?: string; id?: string; minor?: boolean; mini?: boolean; gall_state?: string; is_new?: string; is_mutual?: boolean;}
export interface RelatedGalleryArticlesGallery {fwingList?: Follow[]; followingList?: Follow[];}
export interface RelatedGalleryArticles {result?: string; cause?: string; total?: unknown[]; gallery?: RelatedGalleryArticlesGallery[]; dccon?: unknown[];}
export interface OgLink {result?: boolean; title?: string; description?: string; image?: string; domain?: string; targetHref?: string;}
export interface ArticleTransferResultTransInfo {gallery_name?: string; memo?: string; thumb?: string; origin?: string; date?: string;}
export interface ArticleTransferResult extends ApiResult {trans_info?: ArticleTransferResultTransInfo;}
export interface PollFinishResult {result?: string; msg?: string;}
export interface AiPoll extends ApiResult {key?: string; status?: string; frame?: string; title?: string; options?: string[]; multi?: boolean; permission?: string; ends_at?: string;}
export interface Mention {name?: string; target_no?: string; number?: string; ip?: string; is_user?: number;}
export interface TconInfo {bg_color?: string; font_color?: string;}
export interface DoubleTconInfo {type?: string; memo?: string; bg_color?: string; font_color?: string; dccon?: string; dccon_detail_idx?: string; dccon_mp4?: string;}
export interface CommentListResponseComment {name?: string; user_id?: string; member_icon?: number; gallercon?: string; comment_memo?: string; ipData?: string; voice?: string; dccon?: string; dccon_type?: string; dccon_detail_idx?: string; comment_no?: number; date_time?: string; level?: string; under_step?: boolean; is_delete_flag?: string; del_scope?: number; commentDel_scope?: boolean; modify_scope?: boolean; nonuser_num?: string; mention?: Mention; txtcon?: TconInfo; double_con?: DoubleTconInfo[]; is_modified?: boolean; modify_remain?: number;}
export interface CommentListResponse {result?: string; cause?: string; total_comment?: number; total_page?: number; re_page?: string; comment_list?: CommentListResponseComment[]; preview_list?: CommentListResponseComment[];}
export interface CommentSearchResponseComment {no?: number;}
export interface CommentSearchResponse {result?: boolean; cause?: string; match_cnt?: number; comment_list?: CommentSearchResponseComment[];}
export interface CommentModifyResult {result?: boolean; cause?: string; memo?: string; modify_remain?: number;}
export interface ManagerItem {id?: string; name?: string; situation?: string;}
export interface MiniInfo {gall_hide?: number; total_member?: number; member_limit?: number; list_scope?: string; view_scope?: string; write_scope?: string;}
export interface ManagerRecordData {content?: string; date?: string; manager?: string;}
export interface ManagerRecord {history?: ManagerRecordData[];}
export interface GalleryIntro extends ApiResult {id?: string; ko_name?: string; img?: string; mgallery_desc?: string; master_id?: string; master_name?: string; submanager?: ManagerItem[]; create_dt?: string; new?: boolean; hot_state?: string; total_count?: string; cate_name?: string; mini?: MiniInfo; person?: ManagerRecord; entrust?: boolean;}
export interface PersonGalleryProfile extends ApiResult {profile?: ProfileInfo[];}
export interface UserGallogCount {result?: boolean; cause?: string; article_cnt?: number; reply_cnt?: number;}
export interface GalleryRankInfoGallery {id?: string; rank?: number; new_post?: number;}
export interface GalleryRankInfo {result?: boolean; gallery_list?: GalleryRankInfoGallery[];}
export interface MajorGalleryRanking {category?: string; link?: string; id?: string; rank_type?: string; rank?: number; num?: number; gall_state?: string;}
export interface MinorGalleryRanking {ko_name?: string; link?: string; id?: string; rank_type?: string; rank_updown?: number; rank?: number; gall_state?: string; job?: string; job_detail?: string;}
export interface RecommendArticle {thumb_img?: string; subject?: string; no?: string; ko_name?: string;}
export interface LiveBestArticle {id?: string; no?: number; gall_name?: string; title?: string; thumbnail?: string; comment?: number; is_top?: string; reg_time?: string; category?: string; hit?: number; gall_alias?: string; recommend?: number;}
export interface MainContent {hit?: LiveBestArticle[]; new_gallery?: LiveBestArticle[]; livebest?: LiveBestArticle[]; bestfix?: LiveBestArticle[];}
export interface GalleryCategory {category_no?: number; category_name?: string;}
export interface GalleryNameEntry {category?: number; name?: string; ko_name?: string; linkto?: string; depth?: string;}
export interface PumGalleryInfo extends ApiResult {gall_info?: GalleryInfo;}
export interface PumHistoryHistory {gall_id?: string; gall_no?: number; gall_name?: string; subject?: string; user_id?: string; nickname?: string; regdate?: string; gall_type?: string; member_icon?: string; gallercon?: string;}
export interface PumHistory extends ApiResult {history?: PumHistoryHistory[];}
export interface ManageHistoryResponseAvoid {nickname?: string; user_id?: string; ip?: string; avoid_hour?: string; reg_date?: string; manager_name?: string; manager_id?: string; subject_type?: string; reason?: string; subject?: string; type?: string; ip_user_avoid?: string;}
export interface ManageHistoryResponse {result?: string; cause?: string; avoid_open?: boolean; delete_open?: boolean; setting_open?: boolean; avoid_list?: ManageHistoryResponseAvoid[]; avoid_count?: number; avoid_days?: number; category?: string;}
export interface ManagerInfoEntrustMember {no?: number; subject?: string;}
export interface ManagerInfo extends ApiResult {master_id?: string; master_name?: string; situation?: string; dday?: number; resign_reason?: string; create_dt?: string; up_dt?: string; submanager?: ManagerItem[]; entrust_member?: ManagerInfoEntrustMember[]; request?: boolean;}
export interface ManagerAppointResult extends ApiResult {reason?: string; code?: string;}
export interface ManagerEntrustResult extends ApiResult {data?: ManagerAppointResult[];}
export interface ManagerActionResult extends ApiResult {state?: string;}
export interface SearchResponseInfo {total_page?: number; type?: string;}
export interface SearchResponseGall {title?: string; content?: string; id?: string; no?: number; regdate?: string; url?: string; gall_name?: string; gall_state?: string; thumbnail?: string; is_adult?: number; play_cnt?: number; play_time?: number; rank?: number; gall_type?: string; member_cnt?: number; new_post?: number; total_post?: number; profile_img?: string; verify?: string; info?: string;}
export interface SearchResponse {result?: string; cause?: string; info?: SearchResponseInfo[]; gall_list?: SearchResponseGall[]; recomm_list?: SearchResponseGall[]; list?: SearchResponseGall[]; board?: SearchResponseGall[]; wiki?: SearchResponseGall[]; movie?: SearchResponseGall[]; is_adult_keyword?: boolean; is_illegal_keyword?: boolean; gall_cnt?: number; allowFlag?: boolean;}
export interface AlarmMessageListList {idx?: string; title?: string; message?: string; gallery_id?: string; content_no?: string; comment_content?: string; writer_nick?: string; alarm_type?: string; gall_ko_name?: string; comment_cnt?: number; regdate?: string; type?: string; user_id?: string; ip?: string; comment_nick?: string; comment_no?: number;}
export interface AlarmMessageList {lists?: AlarmMessageListList[];}
export interface ArticleAlarmConfig {self_article?: boolean; article?: boolean; user?: boolean;}
export interface KeywordAlarmSubscriptionsListsUser {user_id?: string; nickname?: string;}
export interface KeywordAlarmSubscriptionsLists {id?: string; ko_name?: string; keyword?: string[]; idx?: number; content_no?: string; title?: string; nickname?: string; reg_date?: string; article_type?: string; comment_no?: string; type?: string; user?: KeywordAlarmSubscriptionsListsUser[];}
export interface KeywordAlarmSubscriptions {lists?: Record<string, KeywordAlarmSubscriptionsLists>; total?: number;}
export interface AlarmSubscriptions {lists?: KeywordAlarmSubscriptionsLists[]; total?: number;}
export interface AlarmSetting {use_yn?: number; keyword?: number; keyword_cnt?: number; recomm?: number; recomm_cnt?: number; attention?: number; article_cnt?: number; activity?: number; notify?: number; notify_cnt?: number; user?: number; user_cnt?: number; recomm_article?: number; pum?: number; guestbook?: number; img_comment?: number;}
export interface MinorNotificationResponseDataAppoint {id?: string; Is_adult?: string; Is_sex?: string; ko_name?: string; reg_dt?: string; status?: string;}
export interface MinorNotificationResponseDataBefired {id?: string; memo?: string; no?: number; reg_dt?: string;}
export interface MinorNotificationResponseData {appoint?: MinorNotificationResponseDataAppoint[]; befired?: MinorNotificationResponseDataBefired[];}
export interface MinorNotificationResponse extends ApiResult {data?: MinorNotificationResponseData;}
export interface MyGalleryResponseMygall {gall_id?: string; gall_koname?: string; gall_hide?: number; is_mini?: boolean; is_person?: boolean;}
export interface MyGalleryResponse extends ApiResult {mygall?: MyGalleryResponseMygall[]; favori?: MyGalleryResponseMygall[];}
export interface ManagedGalleryMymanage {gall_id?: string; gall_koname?: string; gall_type?: string; manager_type?: string; gall_hide?: number; transfer?: string;}
export interface ManagedGallery extends ApiResult {mymanageList?: ManagedGalleryMymanage[];}
export interface JoinedMiniGalleries extends ApiResult {myjoinmini_in?: MyGalleryResponseMygall[]; myjoinmini_hold?: MyGalleryResponseMygall[]; myjoinmini_out?: MyGalleryResponseMygall[];}
export interface MiniGalleryJoinResponse extends ApiResult {join_question?: string;}
export interface MiniGalleryJoinConfirmResult extends ApiResult {status?: string;}
export interface HitconSettingResult {result?: string; cause?: string; best_galler?: string;}
export interface ScrapFolder {no?: number; name?: string;}
export interface ScrapFolderList {result?: boolean; cause?: string; folder_list?: ScrapFolder[];}
export interface ScrapFolderResult {result?: boolean; cause?: string;}
export interface ScrapShareResult {result?: string; cause?: string; isScrap?: boolean; recent_folder?: number; recent_name?: string; folder?: ScrapFolder[];}
export interface ScrapShareMultiResult {result?: boolean; cause?: string; scrap?: number[]; folder?: ScrapFolder[];}
export interface DCConListResponseTab {package_idx?: number; title?: string; img?: string;}
export interface DCConItem extends ApiResult {detail_idx?: number; package_idx?: number; title?: string; img?: string; fav?: number; use?: boolean;}
export interface DCConListResponse {result?: string; cause?: string; tab?: DCConListResponseTab[]; list?: DCConItem[][]; hasFav?: boolean;}
export interface DCConPackageDetailInfo {package_idx?: string; main_img?: string; title?: string; description?: string; mandu?: string; get_state?: string; seller_name?: string; reg_date?: string;}
export interface DCConPackageDetailDetail {img?: string;}
export interface DCConPackageDetail {result?: boolean; cause?: string; info?: DCConPackageDetailInfo[]; detail?: DCConPackageDetailDetail[];}
export interface DCConBuyResult extends ApiResult {code?: string;}
export interface DCConInsertResult extends ApiResult {img_src?: string; alt?: string; img_tag?: string;}
export interface DCConSettingList extends ApiResult {use_list?: DCConItem[]; unuse_list?: DCConItem[];}
export interface BigDCConResult {result?: boolean; expire?: number; article_limit?: number; comment_limit?: number; day_limit?: number; article_cnt?: number; comment_cnt?: number; result_status?: string; cause?: string;}
export interface DCConFolderResult {result?: string; cause?: string; message?: string;}
export interface DCConFolderListTab {name?: string; hide?: number;}
export interface DCConFolderList {result?: string; cause?: string; tab?: DCConFolderListTab[]; list?: DCConItem[][];}
export interface DCConSearchResult {result?: string; cause?: string; tab?: DCConListResponseTab[]; list?: DCConItem[];}
export interface VideoUploadResult {msg?: string; file_no?: string; thum_url_arr?: string[]; width?: number; height?: number;}
export interface VideoInfoResult {result?: string; cause?: string; mv_token?: string; mv_no?: string;}
export interface VoiceDownloadResult {result?: boolean; cause?: string; download?: string; gall?: string; name?: string; title?: string;}
export interface AutoImage {thumb?: string; idx?: number; img?: string; extension?: string;}
export interface AutoImageList extends ApiResult {id?: string; ko_name?: string; random?: string; use?: string; main_image?: number; imgInfo?: AutoImage[];}
export interface AutoImageSettingResult extends ApiResult {gallery_id?: string; main_image?: number; random?: string; use?: string;}
export interface AutoImageGalleryListImgInfo {id?: string; ko_name?: string; random?: string; use?: string; main_image?: number; images?: AutoImage[];}
export interface AutoImageGalleryList extends ApiResult {imgInfo?: AutoImageGalleryListImgInfo[];}
export interface AutoImageUploadResult extends ApiResult {imgInfo?: AutoImage[];}
export interface AppCheck {result?: boolean; cause?: string; ver?: string; notice?: boolean; notice_update?: boolean; gall_id?: string; date?: string; force?: boolean;}
export interface AppUpdateNotice {ver?: string; notice?: string;}
export interface AppNotice {notice?: string; memo2?: string;}
/** `Http`의 `as` 옵션에 쓰는 응답 이름과 타입입니다. */
export interface ResponseMap {ApiResult: ApiResult; LoginResult: LoginResult; ArticleListResponse: ArticleListResponse; ArticleViewResponse: ArticleViewResponse; ArticleImage: ArticleImage; ArticleModifyInfo: ArticleModifyInfo; ArticleDeleteResult: ArticleDeleteResult; ArticleVoteResult: ArticleVoteResult; RelatedGalleryArticles: RelatedGalleryArticles; OgLink: OgLink; ArticleTransferResult: ArticleTransferResult; PollFinishResult: PollFinishResult; AiPoll: AiPoll; CommentListResponse: CommentListResponse; CommentSearchResponse: CommentSearchResponse; CommentModifyResult: CommentModifyResult; GalleryIntro: GalleryIntro; PersonGalleryProfile: PersonGalleryProfile; UserGallogCount: UserGallogCount; GalleryRankInfo: GalleryRankInfo; MajorGalleryRanking: MajorGalleryRanking; MinorGalleryRanking: MinorGalleryRanking; RecommendArticle: RecommendArticle; MainContent: MainContent; LiveBestArticle: LiveBestArticle; GalleryCategory: GalleryCategory; GalleryNameEntry: GalleryNameEntry; PumGalleryInfo: PumGalleryInfo; PumHistory: PumHistory; ManageHistoryResponse: ManageHistoryResponse; ManagerInfo: ManagerInfo; ManagerEntrustResult: ManagerEntrustResult; ManagerAppointResult: ManagerAppointResult; ManagerActionResult: ManagerActionResult; SearchResponse: SearchResponse; AlarmMessageList: AlarmMessageList; ArticleAlarmConfig: ArticleAlarmConfig; KeywordAlarmSubscriptions: KeywordAlarmSubscriptions; AlarmSubscriptions: AlarmSubscriptions; AlarmSetting: AlarmSetting; MinorNotificationResponse: MinorNotificationResponse; MyGalleryResponse: MyGalleryResponse; ManagedGallery: ManagedGallery; JoinedMiniGalleries: JoinedMiniGalleries; MiniGalleryJoinResponse: MiniGalleryJoinResponse; MiniGalleryJoinConfirmResult: MiniGalleryJoinConfirmResult; HitconSettingResult: HitconSettingResult; ScrapFolderList: ScrapFolderList; ScrapFolderResult: ScrapFolderResult; ScrapShareResult: ScrapShareResult; ScrapShareMultiResult: ScrapShareMultiResult; DCConListResponse: DCConListResponse; DCConItem: DCConItem; DCConPackageDetail: DCConPackageDetail; DCConBuyResult: DCConBuyResult; DCConInsertResult: DCConInsertResult; DCConSettingList: DCConSettingList; BigDCConResult: BigDCConResult; DCConFolderResult: DCConFolderResult; DCConFolderList: DCConFolderList; DCConSearchResult: DCConSearchResult; VideoUploadResult: VideoUploadResult; VideoInfoResult: VideoInfoResult; VoiceDownloadResult: VoiceDownloadResult; AutoImageList: AutoImageList; AutoImageSettingResult: AutoImageSettingResult; AutoImageGalleryList: AutoImageGalleryList; AutoImageUploadResult: AutoImageUploadResult; AppCheck: AppCheck; AppUpdateNotice: AppUpdateNotice; AppNotice: AppNotice;}
