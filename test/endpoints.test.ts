import {describe, expect, test} from "bun:test";
import {type DCInside, captchaUrl} from "../src";
import {endpoints} from "./helpers";

/** 모든 공개 메서드가 앱과 같은 주소로 요청을 보내는지 확인합니다. 인코딩·페이징·재시도는 각 모듈 테스트에 있습니다. */
describe("ArticleApi", () => {
    endpoints([
        ["linkPreview", (dc) => dc.articles.linkPreview("https://example.com"), "POST app.dcinside.com/api/oglink", {url: "https://example.com"}],
        ["transferInfo", (dc) => dc.articles.transferInfo(3), "POST app.dcinside.com/api/my_transfer", {confirm_id: "myid", no: "3"}],
        ["cancelTransfer", (dc) => dc.articles.cancelTransfer(3), "POST app.dcinside.com/api/cancel_transfer", {confirm_id: "myid", no: "3"}],
        ["finishPoll", (dc) => dc.articles.finishPoll("con", "poll", "pw"), "POST m.dcinside.com/poll/finish", {con_key: "con", poll: "poll", pw: "pw"}]
    ]);
});

describe("Gallery", () => {
    endpoints([
        ["list", (dc) => dc.gallery("g").list({page: 2, search: {keyword: "bun"}}), "GET app.dcinside.com/api/gall_list_new.php", {id: "g", page: "2", s_type: "subject_m", serVal: "bun", confirm_id: "myid", app_id: "APP"}],
        ["related", (dc) => dc.gallery("g").related(), "POST app.dcinside.com/api/relation_list.php", {id: "g", client_token: "fcm-token"}],
        ["createPoll", (dc) => dc.gallery("g").createPoll({title: "t", items: ["a", "b"]}), "POST upload.dcinside.com/_app_vote_upload.php", {"voteItem[0]": "a", "voteItem[1]": "b"}],
        ["createAiPoll", (dc) => dc.gallery("g").createAiPoll({subject: "s", memo: "m"}), "POST app.dcinside.com/api/aivote/create", {id: "g", subject: "s", memo: "m", user_id: "myid"}],
        ["aiPollDraft", (dc) => dc.gallery("g").aiPollDraft("k"), "POST app.dcinside.com/api/aivote/draft", {id: "g", key: "k", user_id: "myid"}],
        ["saveAiPollDraft", (dc) => dc.gallery("g").saveAiPollDraft("k", {title: "t"}), "POST app.dcinside.com/api/aivote/draft_save", {id: "g", key: "k", title: "t"}],
        ["info", (dc) => dc.gallery("m").info(), "POST app.dcinside.com/api/minor_info", {id: "m", user_id: "myid"}],
        ["info (main)", (dc) => dc.gallery("g").info({main: true}), "POST app.dcinside.com/api/gall_info", {id: "g"}],
        ["personProfile", (dc) => dc.gallery("p").personProfile(), "GET app.dcinside.com/api/person_profile", {id: "p"}],
        ["pumInfo", (dc) => dc.gallery("g").pumInfo(), "GET app.dcinside.com/api/pum/gall_info", {id: "g", confirm_id: "myid"}],
        ["uploadRestriction", (dc) => dc.gallery("g").uploadRestriction("movie"), "GET app.dcinside.com/api/chk_upload_restriction", {id: "g", mode: "movie"}],
        ["addFavorite", (dc) => dc.gallery("g").addFavorite("이름"), "POST app.dcinside.com/api/mygall_modify.php", {gall_id: "g", gall_nm: "이름", mode: "favori_gall"}],
        ["joinMini", (dc) => dc.gallery("mi$x").joinMini(), "POST app.dcinside.com/api/memberjoin", {id: "mi$x"}],
        ["confirmMiniJoin", (dc) => dc.gallery("mi$x").confirmMiniJoin("답"), "POST app.dcinside.com/api/memberjoin_ok", {id: "mi$x", question_memo: "답"}],
        ["cancelMiniJoin", (dc) => dc.gallery("mi$x").cancelMiniJoin(), "POST app.dcinside.com/api/memberjoincancel", {id: "mi$x"}],
        ["quitMini", (dc) => dc.gallery("mi$x").quitMini(), "POST app.dcinside.com/api/memberout_ok", {id: "mi$x"}]
    ]);
});

describe("Article", () => {
    endpoints([
        ["read", (dc) => dc.gallery("g").article(3).read({password: "pw"}), "GET app.dcinside.com/api/gall_view_new.php", {id: "g", no: "3", permission_pw: "pw", confirm_id: "myid", client_id: "fcm-token"}],
        ["images", (dc) => dc.gallery("g").article(3).images(), "GET app.dcinside.com/api/view_img.php", {id: "g", no: "3"}],
        ["modifyInfo", (dc) => dc.gallery("g").article(3).modifyInfo(), "POST app.dcinside.com/api/gall_modify.php", {id: "g", no: "3", user_id: "myid"}],
        ["delete", (dc) => dc.gallery("g").article(3).delete(), "POST app.dcinside.com/api/gall_del.php", {id: "g", no: "3", user_id: "myid"}],
        ["upvote", (dc) => dc.gallery("g").article(3).upvote(), "POST app.dcinside.com/api/_recommend_up.php", {id: "g", no: "3", confirm_id: "myid"}],
        ["downvote", (dc) => dc.gallery("g").article(3).downvote(), "POST app.dcinside.com/api/_recommend_down.php", {id: "g", no: "3", confirm_id: "myid"}],
        ["bestRecommend", (dc) => dc.gallery("g").article(3).bestRecommend(), "POST app.dcinside.com/bestcontent/recommend", {id: "g", no: "3", confirm_id: "myid"}],
        ["modifyPoll", (dc) => dc.gallery("g").article(3).modifyPoll("key"), "POST app.dcinside.com/api/votemodify", {id: "g", no: "3"}],
        ["pumHistory", (dc) => dc.gallery("g").article(3).pumHistory(), "GET app.dcinside.com/api/pum/history", {id: "g", no: "3"}]
    ]);
});

describe("CommentApi", () => {
    endpoints([
        ["list", (dc) => dc.gallery("g").article(3).comments.list({page: 2, sort: "reply"}), "GET app.dcinside.com/api/comment_new.php", {id: "g", no: "3", re_page: "2", csort: "reply", user_id: "myid"}],
        ["imageComments", (dc) => dc.gallery("g").article(3).comments.imageComments("1"), "GET app.dcinside.com/api/img_comment_list", {id: "g", no: "3", fileno: "1"}],
        ["search", (dc) => dc.gallery("g").article(3).comments.search("x", {mine: true}), "GET app.dcinside.com/api/search_comment", {id: "g", no: "3", serval: "x", confirm_id: "myid"}],
        ["write", (dc) => dc.gallery("g").article(3).comments.write("안녕"), "POST app.dcinside.com/api/comment_ok.php", {mode: "com_write", comment_memo: "안녕", user_id: "myid"}],
        ["reply", (dc) => dc.gallery("g").article(3).comments.reply({comment_no: 9, user_id: "writer"}, "안녕"), "POST app.dcinside.com/api/comment_ok.php", {mode: "com_reple", reple_id: "writer", comment_no: "9"}],
        ["writeVoice", (dc) => dc.gallery("g").article(3).comments.writeVoice(new File(["x"], "v.mp3")), "POST upload.dcinside.com/_app_upload.php", {gall_id: "g", gall_no: "3", file_name: "v.mp3"}],
        ["delete", (dc) => dc.gallery("g").article(3).comments.delete(9), "POST app.dcinside.com/api/comment_del.php", {mode: "comment_del", comment_no: "9"}],
        ["modifyInfo", (dc) => dc.gallery("g").article(3).comments.modifyInfo(9), "POST app.dcinside.com/api/comment_modify", {id: "g", no: "3", comment_no: "9", user_id: "myid"}]
    ]);
});

describe("GalleryApi", () => {
    endpoints([
        ["gallogCount", (dc) => dc.galleries.gallogCount("u"), "GET app.dcinside.com/api/usergallogcnt", {g_id: "u"}],
        ["rank", (dc) => dc.galleries.rank(["a", "b"]), "GET app.dcinside.com/api/gallery_rank", {id: "a,b"}],
        ["ranking", (dc) => dc.galleries.ranking("minor"), "GET json2.dcinside.com/json1/mgallmain/mgallery_ranking.php"],
        ["hot", (dc) => dc.galleries.hot("main"), "GET json.dcinside.com/json0/gallmain/gallery_hot_day.php"],
        ["recommended", (dc) => dc.galleries.recommended("x"), "GET json2.dcinside.com/json1/recommend/recommend_x.php"],
        ["main", (dc) => dc.galleries.main(), "GET json2.dcinside.com/json3/main_content.php"],
        ["liveBest", (dc) => dc.galleries.liveBest(), "GET app.dcinside.com/bestcontent/livebest", {app_id: "APP"}],
        ["categories", (dc) => dc.galleries.categories(), "GET json2.dcinside.com/json3/category_name.php"],
        ["names", (dc) => dc.galleries.names(), "GET json2.dcinside.com/json3/gall_name.php"]
    ]);
});

describe("SearchApi", () => {
    endpoints([
        ["search", (dc) => dc.search.search("bun", {type: "gall_name", page: 2}), "POST app.dcinside.com/api/_total_search_new.php", {keyword: "bun", search_type: "gall_name", page: "2", confirm_id: "myid"}]
    ]);
});

describe("NotificationApi", () => {
    endpoints([
        ["messages", (dc) => dc.notifications.messages("U", 2), "GET app.dcinside.com/api/alarm/message", {type: "U", page: "2", client_id: "fcm-token"}],
        ["deleteMessages", (dc) => dc.notifications.deleteMessages(["a", "b"]), "POST app.dcinside.com/api/alarm/del_message", {"del_message[0]": "a", "del_message[1]": "b"}],
        ["deleteAllMessages", (dc) => dc.notifications.deleteAllMessages(), "POST app.dcinside.com/api/alarm/del_all_message", {client_id: "fcm-token"}],
        ["restoreMessages", (dc) => dc.notifications.restoreMessages({idx: "1"}), "POST app.dcinside.com/api/alarm/restore", {restore_type: "del_restore", restore_data: "{\"idx\":\"1\"}"}],
        ["settings", (dc) => dc.notifications.settings(), "GET app.dcinside.com/api/alarm/setting", {client_id: "fcm-token"}],
        ["updateSettings", (dc) => dc.notifications.updateSettings({use_yn: 1, guestbook: 0}), "POST app.dcinside.com/api/alarm/setting", {use_yn: "1", guestbook: "0"}],
        ["articles", (dc) => dc.notifications.articles(), "GET app.dcinside.com/api/alarm/article", {client_id: "fcm-token"}],
        ["recommends", (dc) => dc.notifications.recommends(), "GET app.dcinside.com/api/alarm/recomm", {client_id: "fcm-token"}],
        ["notices", (dc) => dc.notifications.notices(), "GET app.dcinside.com/api/alarm/notify", {client_id: "fcm-token"}]
    ]);
});

describe("GalleryNotificationApi", () => {
    endpoints([
        ["setReceive", (dc) => dc.gallery("g").notifications.setReceive(3, true), "POST app.dcinside.com/api/alarm/receive", {id: "g", no: "3", receive: "1"}],
        ["articleConfig", (dc) => dc.gallery("g").notifications.articleConfig(3), "GET app.dcinside.com/api/alarm/get_article_config", {id: "g", no: "3"}],
        ["articles", (dc) => dc.gallery("g").notifications.articles(), "GET app.dcinside.com/api/alarm/article", {id: "g"}],
        ["subscribeArticle", (dc) => dc.gallery("g").notifications.subscribeArticle({no: 3, galleryName: "이름", nickname: "닉", subject: "제목"}), "POST app.dcinside.com/api/alarm/article", {id: "g", no: "3", ko_name: "이름", subject: "제목"}],
        ["unsubscribeArticle", (dc) => dc.gallery("g").notifications.unsubscribeArticle(3), "POST app.dcinside.com/api/alarm/del_article", {article_type: "A", type: "U", no: "3"}],
        ["users", (dc) => dc.gallery("g").notifications.users(), "GET app.dcinside.com/api/alarm/user", {id: "g", client_id: "fcm-token"}],
        ["subscribeUser", (dc) => dc.gallery("g").notifications.subscribeUser({userId: "u"}), "POST app.dcinside.com/api/alarm/user", {id: "g", user_id: "u"}],
        ["unsubscribeUser", (dc) => dc.gallery("g").notifications.unsubscribeUser("u"), "POST app.dcinside.com/api/alarm/del_user", {user_id: "u"}],
        ["keywords", (dc) => dc.gallery("g").notifications.keywords(), "GET app.dcinside.com/api/alarm/keyword", {id: "g"}],
        ["subscribeKeyword", (dc) => dc.gallery("g").notifications.subscribeKeyword("키"), "POST app.dcinside.com/api/alarm/keyword", {keyword: "키", id: "g"}],
        ["unsubscribeKeyword", (dc) => dc.gallery("g").notifications.unsubscribeKeyword("키"), "POST app.dcinside.com/api/alarm/del_keyword", {keyword: "키"}],
        ["unsubscribeAllKeywords", (dc) => dc.gallery("g").notifications.unsubscribeAllKeywords(), "POST app.dcinside.com/api/alarm/del_keyword_all", {id: "g"}],
        ["subscribeRecommend", (dc) => dc.gallery("g").notifications.subscribeRecommend(), "POST app.dcinside.com/api/alarm/recomm", {id: "g"}],
        ["unsubscribeRecommend", (dc) => dc.gallery("g").notifications.unsubscribeRecommend(), "POST app.dcinside.com/api/alarm/del_recomm", {id: "g"}],
        ["subscribeNotice", (dc) => dc.gallery("g").notifications.subscribeNotice(), "POST app.dcinside.com/api/alarm/notify", {id: "g"}],
        ["unsubscribeNotice", (dc) => dc.gallery("g").notifications.unsubscribeNotice(), "POST app.dcinside.com/api/alarm/del_notify", {id: "g"}],
        ["subscribeComment", (dc) => dc.gallery("g").notifications.subscribeComment(3, 9), "POST app.dcinside.com/api/comment_del.php", {mode: "comment_noti", comment_no: "9"}],
        ["minorNotification", (dc) => dc.gallery("g").notifications.minorNotification(), "POST app.dcinside.com/alarm/minor-notification", {id: "g", confirm_id: "myid"}],
        ["confirmMinorNotification", (dc) => dc.gallery("g").notifications.confirmMinorNotification(3), "POST app.dcinside.com/alarm/minor-notificationconfirm", {id: "g", no: "3"}]
    ]);
});

describe("UserApi", () => {
    endpoints([
        ["myGalleries", (dc) => dc.user.myGalleries(), "POST app.dcinside.com/api/mygall.php", {user_id: "myid"}],
        ["sortFavorites", (dc) => dc.user.sortFavorites(["a", "b"]), "POST app.dcinside.com/api/mygall_modify.php", {"gall_array[0]": "a", "gall_array[1]": "b", mode: "favori_gall_sort"}],
        ["clearFavorites", (dc) => dc.user.clearFavorites(), "POST app.dcinside.com/api/mygall_modify.php", {mode: "favori_all_del"}],
        ["managedGalleries", (dc) => dc.user.managedGalleries(), "POST app.dcinside.com/api/mymanageGallChk", {user_id: "myid"}],
        ["joinedMiniGalleries", (dc) => dc.user.joinedMiniGalleries(), "POST app.dcinside.com/api/myminijoinGallChk", {user_id: "myid"}],
        ["hitcon", (dc) => dc.user.hitcon(true), "POST m.dcinside.com/aside/usehitcon", {confirm_id: "myid", use_bestcon: "1", app_id: "APP"}],
        ["scrapFolders", (dc) => dc.user.scrapFolders(), "POST app.dcinside.com/api/scrap-folder", {confirm_id: "myid"}],
        ["editScrapFolder", (dc) => dc.user.editScrapFolder("add", "이름"), "POST app.dcinside.com/api/edit-scrap-folder", {mode: "add", f_name: "이름"}],
        ["deleteScrapFolder", (dc) => dc.user.deleteScrapFolder(1, 2), "POST app.dcinside.com/api/delete-scrap-folder", {f_no: "1", move_no: "2"}],
        ["sortScrapFolder", (dc) => dc.user.sortScrapFolder(1, "next", 3), "POST app.dcinside.com/api/sort-scrap-folder", {f_no: "1", next: "3"}],
        ["moveScrap", (dc) => dc.user.moveScrap("s", 1, true), "POST app.dcinside.com/api/move-scrap", {scrap: "s", f_no: "1", is_view: "1"}],
        ["addScrap", (dc) => dc.user.addScrap({id: "g", no: 3, type: "A"}), "POST app.dcinside.com/api/share-scrap", {id: "g", no: "3", type: "A"}],
        ["addScraps", (dc) => dc.user.addScraps(1, [{id: "g", no: 3}]), "POST app.dcinside.com/api/share-scrap-multi", {f_no: "1", scrap_list: "[{\"id\":\"g\",\"no\":3}]"}],
        ["deleteScrap", (dc) => dc.user.deleteScrap({id: "g", no: 3}), "POST app.dcinside.com/api/del-scrap", {id: "g", no: "3"}]
    ]);
});

describe("ManagementApi", () => {
    endpoints([
        ["setNotice", (dc) => dc.gallery("g").management.setNotice(3), "POST app.dcinside.com/api/_manager_request.php", {id: "g", no: "3", mode: "notify", user_id: "myid"}],
        ["setRecommend", (dc) => dc.gallery("g").management.setRecommend(3), "POST app.dcinside.com/api/_manager_request.php", {mode: "recommend"}],
        ["bump", (dc) => dc.gallery("g").management.bump(3), "POST app.dcinside.com/api/_manager_request.php", {mode: "bump"}],
        ["changeHeadText", (dc) => dc.gallery("g").management.changeHeadText(3, 7), "POST app.dcinside.com/api/_manager_request.php", {mode: "headtext", headtxt_no: "7"}],
        ["reorderNotices", (dc) => dc.gallery("g").management.reorderNotices(3, [5, 4]), "POST app.dcinside.com/api/_manager_request.php", {mode: "change_noti", "o_no[0]": "5", "o_no[1]": "4"}],
        ["fixToday", (dc) => dc.gallery("g").management.fixToday(3), "POST app.dcinside.com/api/fixtoday", {id: "g", no: "3", user_id: "myid"}],
        ["blockImage", (dc) => dc.gallery("mi$abc").management.blockImage(3, {rel1: "r1", rel2: "r2", imgSrc: "s", subject: "t"}), "POST app.dcinside.com/management/mini/blockImg/abc", {confirm_id: "myid", no: "3", rel1: "r1", imgSrc: "s"}],
        ["clearImageBlock", (dc) => dc.gallery("programming").management.clearImageBlock({rel1: "r1", rel2: "r2"}), "POST app.dcinside.com/management/minor/blockImgClear/programming", {confirm_id: "myid"}],
        ["history", (dc) => dc.gallery("g").management.history({category: "delete", page: 2, mine: true}), "POST app.dcinside.com/api/managehistory", {id: "g", category: "delete", page: "2", mylist: "1"}],
        ["managerInfo", (dc) => dc.gallery("g").management.managerInfo(), "POST app.dcinside.com/api/manager_info", {id: "g", confirm_id: "myid"}],
        ["entrust", (dc) => dc.gallery("g").management.entrust("부탁"), "POST app.dcinside.com/api/manager_entrust", {id: "g", entrust_memo: "부탁", confirm_id: "myid"}],
        ["respondAppointment", (dc) => dc.gallery("g").management.respondAppointment("mode", true), "POST app.dcinside.com/minor/minor-appointagreemanager", {id: "g", mode: "mode", agree: "1"}]
    ]);
});

describe("DCConApi", () => {
    endpoints([
        ["list", (dc) => dc.dccons.list(), "POST app.dcinside.com/api/dccon.php", {type: "list", user_id: "myid"}],
        ["recent", (dc) => dc.dccons.recent(), "POST app.dcinside.com/api/dccon.php", {type: "recent"}],
        ["detail", (dc) => dc.dccons.detail(3), "POST app.dcinside.com/api/dccon.php", {package_idx: "3", type: "package_detail"}],
        ["buy", (dc) => dc.dccons.buy(3), "POST app.dcinside.com/api/dccon.php", {package_idx: "3", type: "buy_dccon"}],
        ["insert", (dc) => dc.dccons.insert({package_idx: 3, detail_idx: 4}), "POST app.dcinside.com/api/dccon.php", {package_idx: "3", detail_idx: "4", type: "insert"}],
        ["settings", (dc) => dc.dccons.settings(), "POST app.dcinside.com/api/dccon.php", {type: "setting"}],
        ["saveSettings", (dc) => dc.dccons.saveSettings(["a"]), "POST app.dcinside.com/api/dccon.php", {type: "setting_save", "setting_data[0]": "a"}],
        ["bigDccon", (dc) => dc.dccons.bigDccon(), "POST app.dcinside.com/api/dccon.php", {type: "chk_bigdccon"}],
        ["deletePackages", (dc) => dc.dccons.deletePackages([1, 2]), "POST app.dcinside.com/api/dccon/del", {package_idx_list: "[1,2]"}],
        ["folders", (dc) => dc.dccons.folders(), "GET app.dcinside.com/api/dccon/folder", {user_id: "myid"}],
        ["addFolder", (dc) => dc.dccons.addFolder("이름"), "POST app.dcinside.com/api/dccon/folder/add", {folder_name: "이름", user_id: "myid"}],
        ["deleteFolder", (dc) => dc.dccons.deleteFolder("이름"), "POST app.dcinside.com/api/dccon/folder/del", {folder_name: "이름"}],
        ["updateFolder", (dc) => dc.dccons.updateFolder("a", "b"), "POST app.dcinside.com/api/dccon/folder/update", {old_folder_name: "a", new_folder_name: "b"}],
        ["updateFolderList", (dc) => dc.dccons.updateFolderList([]), "POST app.dcinside.com/api/dccon/folder/update-list", {folder_list: "[]"}],
        ["addToFolder", (dc) => dc.dccons.addToFolder({package_idx: 3, detail_idx: 4}, "이름"), "POST app.dcinside.com/api/dccon/folder-item/add", {package_idx: "3", detail_idx: "4", folder_names: "이름"}],
        ["removeFromFolder", (dc) => dc.dccons.removeFromFolder({package_idx: 3, detail_idx: 4}, "이름"), "POST app.dcinside.com/api/dccon/folder-item/del", {folder_name: "이름"}],
        ["search", (dc) => dc.dccons.search("고양이"), "POST app.dcinside.com/api/dccon/search", {keyword: "고양이", user_id: "myid"}],
        ["aliasIcons", (dc) => dc.dccons.aliasIcons(4), "POST app.dcinside.com/api/dccon/alias-icon", {detail_idx: "4"}],
        ["tab", (dc) => dc.dccons.tab(3), "POST app.dcinside.com/api/dccon/tab", {package_idx: "3"}],
        ["tabItems", (dc) => dc.dccons.tabItems(3), "POST app.dcinside.com/api/dccon/tab-item", {package_idx: "3"}]
    ]);
});

describe("UploadApi", () => {
    endpoints([
        ["images", (dc) => dc.uploads.images([new Blob(["x"])]), "POST upload.dcinside.com/upload_img_auto.php", {confirm_id: "myid", client_id: "fcm-token"}],
        ["voiceDownload", (dc) => dc.uploads.voiceDownload("vr"), "POST m.dcinside.com/voice/download", {vr: "vr"}]
    ]);
});

describe("GalleryUploadApi", () => {
    endpoints([
        ["movie", (dc) => dc.gallery("g").uploads.movie(new Blob(["x"])), "POST m4up4.dcinside.com/movie_upload_v1.php", {id: "g", thum_count: "1"}],
        ["movieInfo", (dc) => dc.gallery("g").uploads.movieInfo({thumbnail: "t", width: 10, height: 20}), "POST app.dcinside.com/movie/insert-mvinfo", {id: "g", mv_thumb: "t", mv_width: "10"}],
        ["modifyMovieInfo", (dc) => dc.gallery("g").uploads.modifyMovieInfo({token: "tok", movieNo: "7"}), "POST app.dcinside.com/movie/modify-mvinfo", {mv_token: "tok", mv_no: "7"}],
        ["voice", (dc) => dc.gallery("g").uploads.voice(new File(["x"], "v.mp3")), "POST upload.dcinside.com/_app_vr_board.php", {gall_id: "g", user_id: "myid"}]
    ]);
});

describe("AutoImageApi", () => {
    endpoints([
        ["list", (dc) => dc.autoImages.list(), "GET app.dcinside.com/api/autozzal/list", {id: "X", confirm_id: "myid", client_id: "fcm-token"}],
        ["galleries", (dc) => dc.autoImages.galleries(), "GET app.dcinside.com/api/autozzal/my_list", {mode: "gallery"}],
        ["myImages", (dc) => dc.autoImages.myImages(), "GET app.dcinside.com/api/autozzal/my_list", {mode: "all"}],
        ["setting", (dc) => dc.autoImages.setting(true), "POST app.dcinside.com/api/autozzal/setting", {mode: "use", use: "1", id: "X"}],
        ["setMain", (dc) => dc.autoImages.setMain("img", "g"), "POST app.dcinside.com/api/autozzal/main_image", {id: "g", img: "img"}],
        ["add", (dc) => dc.autoImages.add(["a"], "g"), "POST app.dcinside.com/api/autozzal/insert", {id: "g", "img[0]": "a"}],
        ["remove", (dc) => dc.autoImages.remove(["a"]), "POST app.dcinside.com/api/autozzal/delete", {"img[0]": "a"}],
        ["removeMine", (dc) => dc.autoImages.removeMine(["a"]), "POST app.dcinside.com/api/autozzal/my_delete", {"img[0]": "a"}]
    ]);
});

describe("AppApi", () => {
    endpoints([
        ["check", (dc) => dc.app.check(), "GET json2.dcinside.com/json0/app_check_A_rina_one_new.php"],
        ["updateNotice", (dc) => dc.app.updateNotice(), "GET json2.dcinside.com/json0/update_notice_A_rina_one_new.php"],
        ["notice", (dc) => dc.app.notice(), "GET json2.dcinside.com/json0/app_dc_notice_one_new.php"]
    ]);
});

describe("captchaUrl", () => {
    test("builds the app's captcha image addresses", () => {
        expect(captchaUrl("comment", "k", "g")).toBe("https://app.dcinside.com/code_reple.php?type=C&id=g&dccode=k");
        expect(captchaUrl("article", "k", "g")).toBe("https://app.dcinside.com/code.php?id=g&dccode=k");
        expect(captchaUrl("login", "k")).toBe("https://app.dcinside.com/captcha/code?id=login_botchk&type=L&dccode=k");
    });
});
