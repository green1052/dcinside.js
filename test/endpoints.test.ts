import {describe, expect, test} from "bun:test";
import {type DCInside, captchaUrl} from "../src";
import {endpoints} from "./helpers";

/** 모든 공개 메서드가 앱과 같은 주소로 요청을 보내는지 확인합니다. 인코딩·페이징·재시도는 각 모듈 테스트에 있습니다. */
describe("ArticleApi", () => {
    endpoints([
        ["list", (dc) => dc.articles.list({gallery: "g", page: 2, search: {keyword: "bun"}}), "GET app.dcinside.com/api/gall_list_new.php", {id: "g", page: "2", s_type: "subject_m", serVal: "bun", confirm_id: "myid", app_id: "APP"}],
        ["read", (dc) => dc.articles.read("g", 3, {password: "pw"}), "GET app.dcinside.com/api/gall_view_new.php", {id: "g", no: "3", permission_pw: "pw", confirm_id: "myid", client_id: "fcm-token"}],
        ["images", (dc) => dc.articles.images("g", 3), "GET app.dcinside.com/api/view_img.php", {id: "g", no: "3"}],
        ["modifyInfo", (dc) => dc.articles.modifyInfo("g", 3), "POST app.dcinside.com/api/gall_modify.php", {id: "g", no: "3", user_id: "myid"}],
        ["delete", (dc) => dc.articles.delete("g", 3), "POST app.dcinside.com/api/gall_del.php", {id: "g", no: "3", user_id: "myid"}],
        ["upvote", (dc) => dc.articles.upvote("g", 3), "POST app.dcinside.com/api/_recommend_up.php", {id: "g", no: "3", confirm_id: "myid"}],
        ["downvote", (dc) => dc.articles.downvote("g", 3), "POST app.dcinside.com/api/_recommend_down.php", {id: "g", no: "3", confirm_id: "myid"}],
        ["bestRecommend", (dc) => dc.articles.bestRecommend("g", 3), "POST app.dcinside.com/bestcontent/recommend", {id: "g", no: "3", confirm_id: "myid"}],
        ["related", (dc) => dc.articles.related("g"), "POST app.dcinside.com/api/relation_list.php", {id: "g", client_token: "fcm-token"}],
        ["linkPreview", (dc) => dc.articles.linkPreview("https://example.com"), "POST app.dcinside.com/api/oglink", {url: "https://example.com"}],
        ["transferInfo", (dc) => dc.articles.transferInfo(3), "POST app.dcinside.com/api/my_transfer", {confirm_id: "myid", no: "3"}],
        ["cancelTransfer", (dc) => dc.articles.cancelTransfer(3), "POST app.dcinside.com/api/cancel_transfer", {confirm_id: "myid", no: "3"}],
        ["createPoll", (dc) => dc.articles.createPoll({gallery: "g", title: "t", items: ["a", "b"]}), "POST upload.dcinside.com/_app_vote_upload.php", {"voteItem[0]": "a", "voteItem[1]": "b"}],
        ["modifyPoll", (dc) => dc.articles.modifyPoll("g", 3, "key"), "POST app.dcinside.com/api/votemodify", {id: "g", no: "3"}],
        ["finishPoll", (dc) => dc.articles.finishPoll("con", "poll", "pw"), "POST m.dcinside.com/poll/finish", {con_key: "con", poll: "poll", pw: "pw"}],
        ["createAiPoll", (dc) => dc.articles.createAiPoll({gallery: "g", subject: "s", memo: "m"}), "POST app.dcinside.com/api/aivote/create", {id: "g", subject: "s", memo: "m", user_id: "myid"}],
        ["aiPollDraft", (dc) => dc.articles.aiPollDraft("g", "k"), "POST app.dcinside.com/api/aivote/draft", {id: "g", key: "k", user_id: "myid"}],
        ["saveAiPollDraft", (dc) => dc.articles.saveAiPollDraft("g", "k", {title: "t"}), "POST app.dcinside.com/api/aivote/draft_save", {id: "g", key: "k", title: "t"}]
    ]);
});

describe("CommentApi", () => {
    endpoints([
        ["list", (dc) => dc.comments.list("g", 3, {page: 2, sort: "reply"}), "GET app.dcinside.com/api/comment_new.php", {id: "g", no: "3", re_page: "2", csort: "reply", user_id: "myid"}],
        ["imageComments", (dc) => dc.comments.imageComments("g", 3, "1"), "GET app.dcinside.com/api/img_comment_list", {id: "g", no: "3", fileno: "1"}],
        ["search", (dc) => dc.comments.search("g", 3, "x", {mine: true}), "GET app.dcinside.com/api/search_comment", {id: "g", no: "3", serval: "x", confirm_id: "myid"}],
        ["write", (dc) => dc.comments.write("g", 3, "안녕"), "POST app.dcinside.com/api/comment_ok.php", {mode: "com_write", comment_memo: "안녕", user_id: "myid"}],
        ["reply", (dc) => dc.comments.reply("g", 3, {comment_no: 9, user_id: "writer"}, "안녕"), "POST app.dcinside.com/api/comment_ok.php", {mode: "com_reple", reple_id: "writer", comment_no: "9"}],
        ["writeVoice", (dc) => dc.comments.writeVoice("g", 3, new File(["x"], "v.mp3")), "POST upload.dcinside.com/_app_upload.php", {gall_id: "g", gall_no: "3", file_name: "v.mp3"}],
        ["delete", (dc) => dc.comments.delete("g", 3, 9), "POST app.dcinside.com/api/comment_del.php", {mode: "comment_del", comment_no: "9"}],
        ["modifyInfo", (dc) => dc.comments.modifyInfo("g", 3, 9), "POST app.dcinside.com/api/comment_modify", {id: "g", no: "3", comment_no: "9", user_id: "myid"}]
    ]);
});

describe("GalleryApi", () => {
    endpoints([
        ["info", (dc) => dc.galleries.info("m"), "POST app.dcinside.com/api/minor_info", {id: "m", user_id: "myid"}],
        ["info (main)", (dc) => dc.galleries.info("g", {main: true}), "POST app.dcinside.com/api/gall_info", {id: "g"}],
        ["personProfile", (dc) => dc.galleries.personProfile("p"), "GET app.dcinside.com/api/person_profile", {id: "p"}],
        ["gallogCount", (dc) => dc.galleries.gallogCount("u"), "GET app.dcinside.com/api/usergallogcnt", {g_id: "u"}],
        ["rank", (dc) => dc.galleries.rank(["a", "b"]), "GET app.dcinside.com/api/gallery_rank", {id: "a,b"}],
        ["ranking", (dc) => dc.galleries.ranking("minor"), "GET json2.dcinside.com/json1/mgallmain/mgallery_ranking.php"],
        ["hot", (dc) => dc.galleries.hot("main"), "GET json.dcinside.com/json0/gallmain/gallery_hot_day.php"],
        ["recommended", (dc) => dc.galleries.recommended("x"), "GET json2.dcinside.com/json1/recommend/recommend_x.php"],
        ["main", (dc) => dc.galleries.main(), "GET json2.dcinside.com/json3/main_content.php"],
        ["liveBest", (dc) => dc.galleries.liveBest(), "GET app.dcinside.com/bestcontent/livebest", {app_id: "APP"}],
        ["categories", (dc) => dc.galleries.categories(), "GET json2.dcinside.com/json3/category_name.php"],
        ["names", (dc) => dc.galleries.names(), "GET json2.dcinside.com/json3/gall_name.php"],
        ["pumInfo", (dc) => dc.galleries.pumInfo("g"), "GET app.dcinside.com/api/pum/gall_info", {id: "g", confirm_id: "myid"}],
        ["pumHistory", (dc) => dc.galleries.pumHistory("g", 3), "GET app.dcinside.com/api/pum/history", {id: "g", no: "3"}],
        ["uploadRestriction", (dc) => dc.galleries.uploadRestriction("g", "movie"), "GET app.dcinside.com/api/chk_upload_restriction", {id: "g", mode: "movie"}]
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
        ["setReceive", (dc) => dc.notifications.setReceive("g", 3, true), "POST app.dcinside.com/api/alarm/receive", {id: "g", no: "3", receive: "1"}],
        ["articleConfig", (dc) => dc.notifications.articleConfig("g", 3), "GET app.dcinside.com/api/alarm/get_article_config", {id: "g", no: "3"}],
        ["articles", (dc) => dc.notifications.articles({gallery: "g"}), "GET app.dcinside.com/api/alarm/article", {id: "g"}],
        ["subscribeArticle", (dc) => dc.notifications.subscribeArticle({gallery: "g", no: 3, galleryName: "이름", nickname: "닉", subject: "제목"}), "POST app.dcinside.com/api/alarm/article", {id: "g", no: "3", ko_name: "이름", subject: "제목"}],
        ["unsubscribeArticle", (dc) => dc.notifications.unsubscribeArticle("g", 3), "POST app.dcinside.com/api/alarm/del_article", {article_type: "A", type: "U", no: "3"}],
        ["users", (dc) => dc.notifications.users("g"), "GET app.dcinside.com/api/alarm/user", {id: "g", client_id: "fcm-token"}],
        ["subscribeUser", (dc) => dc.notifications.subscribeUser({gallery: "g", userId: "u"}), "POST app.dcinside.com/api/alarm/user", {id: "g", user_id: "u"}],
        ["unsubscribeUser", (dc) => dc.notifications.unsubscribeUser("g", "u"), "POST app.dcinside.com/api/alarm/del_user", {user_id: "u"}],
        ["keywords", (dc) => dc.notifications.keywords("g"), "GET app.dcinside.com/api/alarm/keyword", {id: "g"}],
        ["subscribeKeyword", (dc) => dc.notifications.subscribeKeyword("g", "키"), "POST app.dcinside.com/api/alarm/keyword", {keyword: "키", id: "g"}],
        ["unsubscribeKeyword", (dc) => dc.notifications.unsubscribeKeyword("g", "키"), "POST app.dcinside.com/api/alarm/del_keyword", {keyword: "키"}],
        ["unsubscribeAllKeywords", (dc) => dc.notifications.unsubscribeAllKeywords("g"), "POST app.dcinside.com/api/alarm/del_keyword_all", {id: "g"}],
        ["recommends", (dc) => dc.notifications.recommends(), "GET app.dcinside.com/api/alarm/recomm", {client_id: "fcm-token"}],
        ["subscribeRecommend", (dc) => dc.notifications.subscribeRecommend("g"), "POST app.dcinside.com/api/alarm/recomm", {id: "g"}],
        ["unsubscribeRecommend", (dc) => dc.notifications.unsubscribeRecommend("g"), "POST app.dcinside.com/api/alarm/del_recomm", {id: "g"}],
        ["notices", (dc) => dc.notifications.notices(), "GET app.dcinside.com/api/alarm/notify", {client_id: "fcm-token"}],
        ["subscribeNotice", (dc) => dc.notifications.subscribeNotice("g"), "POST app.dcinside.com/api/alarm/notify", {id: "g"}],
        ["unsubscribeNotice", (dc) => dc.notifications.unsubscribeNotice("g"), "POST app.dcinside.com/api/alarm/del_notify", {id: "g"}],
        ["subscribeComment", (dc) => dc.notifications.subscribeComment("g", 3, 9), "POST app.dcinside.com/api/comment_del.php", {mode: "comment_noti", comment_no: "9"}],
        ["minorNotification", (dc) => dc.notifications.minorNotification("g"), "POST app.dcinside.com/alarm/minor-notification", {id: "g", confirm_id: "myid"}],
        ["confirmMinorNotification", (dc) => dc.notifications.confirmMinorNotification("g", 3), "POST app.dcinside.com/alarm/minor-notificationconfirm", {id: "g", no: "3"}]
    ]);
});

describe("UserApi", () => {
    endpoints([
        ["myGalleries", (dc) => dc.user.myGalleries(), "POST app.dcinside.com/api/mygall.php", {user_id: "myid"}],
        ["addFavorite", (dc) => dc.user.addFavorite("g", "이름"), "POST app.dcinside.com/api/mygall_modify.php", {gall_id: "g", gall_nm: "이름", mode: "favori_gall"}],
        ["sortFavorites", (dc) => dc.user.sortFavorites(["a", "b"]), "POST app.dcinside.com/api/mygall_modify.php", {"gall_array[0]": "a", "gall_array[1]": "b", mode: "favori_gall_sort"}],
        ["clearFavorites", (dc) => dc.user.clearFavorites(), "POST app.dcinside.com/api/mygall_modify.php", {mode: "favori_all_del"}],
        ["managedGalleries", (dc) => dc.user.managedGalleries(), "POST app.dcinside.com/api/mymanageGallChk", {user_id: "myid"}],
        ["joinedMiniGalleries", (dc) => dc.user.joinedMiniGalleries(), "POST app.dcinside.com/api/myminijoinGallChk", {user_id: "myid"}],
        ["joinMini", (dc) => dc.user.joinMini("mi$x"), "POST app.dcinside.com/api/memberjoin", {id: "mi$x"}],
        ["confirmMiniJoin", (dc) => dc.user.confirmMiniJoin("mi$x", "답"), "POST app.dcinside.com/api/memberjoin_ok", {id: "mi$x", question_memo: "답"}],
        ["cancelMiniJoin", (dc) => dc.user.cancelMiniJoin("mi$x"), "POST app.dcinside.com/api/memberjoincancel", {id: "mi$x"}],
        ["quitMini", (dc) => dc.user.quitMini("mi$x"), "POST app.dcinside.com/api/memberout_ok", {id: "mi$x"}],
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
        ["setNotice", (dc) => dc.management.setNotice("g", 3), "POST app.dcinside.com/api/_manager_request.php", {id: "g", no: "3", mode: "notify", user_id: "myid"}],
        ["setRecommend", (dc) => dc.management.setRecommend("g", 3), "POST app.dcinside.com/api/_manager_request.php", {mode: "recommend"}],
        ["bump", (dc) => dc.management.bump("g", 3), "POST app.dcinside.com/api/_manager_request.php", {mode: "bump"}],
        ["changeHeadText", (dc) => dc.management.changeHeadText("g", 3, 7), "POST app.dcinside.com/api/_manager_request.php", {mode: "headtext", headtxt_no: "7"}],
        ["reorderNotices", (dc) => dc.management.reorderNotices("g", 3, [5, 4]), "POST app.dcinside.com/api/_manager_request.php", {mode: "change_noti", "o_no[0]": "5", "o_no[1]": "4"}],
        ["fixToday", (dc) => dc.management.fixToday("g", 3), "POST app.dcinside.com/api/fixtoday", {id: "g", no: "3", user_id: "myid"}],
        ["blockImage", (dc) => dc.management.blockImage("mi$abc", 3, {rel1: "r1", rel2: "r2", imgSrc: "s", subject: "t"}), "POST app.dcinside.com/management/mini/blockImg/abc", {confirm_id: "myid", no: "3", rel1: "r1", imgSrc: "s"}],
        ["clearImageBlock", (dc) => dc.management.clearImageBlock("programming", {rel1: "r1", rel2: "r2"}), "POST app.dcinside.com/management/minor/blockImgClear/programming", {confirm_id: "myid"}],
        ["history", (dc) => dc.management.history("g", {category: "delete", page: 2, mine: true}), "POST app.dcinside.com/api/managehistory", {id: "g", category: "delete", page: "2", mylist: "1"}],
        ["managerInfo", (dc) => dc.management.managerInfo("g"), "POST app.dcinside.com/api/manager_info", {id: "g", confirm_id: "myid"}],
        ["entrust", (dc) => dc.management.entrust("g", "부탁"), "POST app.dcinside.com/api/manager_entrust", {id: "g", entrust_memo: "부탁", confirm_id: "myid"}],
        ["respondAppointment", (dc) => dc.management.respondAppointment("g", "mode", true), "POST app.dcinside.com/minor/minor-appointagreemanager", {id: "g", mode: "mode", agree: "1"}]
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
        ["movie", (dc) => dc.uploads.movie("g", new Blob(["x"])), "POST m4up4.dcinside.com/movie_upload_v1.php", {id: "g", thum_count: "1"}],
        ["movieInfo", (dc) => dc.uploads.movieInfo({gallery: "g", thumbnail: "t", width: 10, height: 20}), "POST app.dcinside.com/movie/insert-mvinfo", {id: "g", mv_thumb: "t", mv_width: "10"}],
        ["modifyMovieInfo", (dc) => dc.uploads.modifyMovieInfo({gallery: "g", token: "tok", movieNo: "7"}), "POST app.dcinside.com/movie/modify-mvinfo", {mv_token: "tok", mv_no: "7"}],
        ["voice", (dc) => dc.uploads.voice("g", new File(["x"], "v.mp3")), "POST upload.dcinside.com/_app_vr_board.php", {gall_id: "g", user_id: "myid"}],
        ["voiceDownload", (dc) => dc.uploads.voiceDownload("vr"), "POST m.dcinside.com/voice/download", {vr: "vr"}]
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
