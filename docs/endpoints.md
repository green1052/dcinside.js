# 엔드포인트 목록

각 메서드가 실제로 호출하는 앱 엔드포인트입니다.

## `dc.articles` / `dc.gallery(id)`

| 메서드 | 엔드포인트 |
| --- | --- |
| `gallery.list()` | `GET app.dcinside.com/api/gall_list_new.php` |
| `gallery.pages()` | `(위 메서드 사용)` |
| `article.read()` | `GET app.dcinside.com/api/gall_view_new.php` |
| `article.images()` | `GET app.dcinside.com/api/view_img.php` |
| `gallery.write()` | `POST upload.dcinside.com/_app_write_api.php` |
| `article.modifyInfo()` | `POST app.dcinside.com/api/gall_modify.php` |
| `article.delete()` | `POST app.dcinside.com/api/gall_del.php` |
| `article.upvote()` | `POST app.dcinside.com/api/_recommend_up.php` |
| `article.downvote()` | `POST app.dcinside.com/api/_recommend_down.php` |
| `articles.bestRecommend()` | `POST app.dcinside.com/bestcontent/recommend` |
| `gallery.related()` | `POST app.dcinside.com/api/relation_list.php` |
| `articles.linkPreview()` | `POST app.dcinside.com/api/oglink` |
| `articles.transferInfo()` | `POST app.dcinside.com/api/my_transfer` |
| `articles.cancelTransfer()` | `POST app.dcinside.com/api/cancel_transfer` |
| `article.reportUrl()` | `URL m.dcinside.com/api/report.php` |
| `gallery.createPoll()` | `POST upload.dcinside.com/_app_vote_upload.php` |
| `article.modifyPoll()` | `POST app.dcinside.com/api/votemodify` |
| `articles.finishPoll()` | `POST m.dcinside.com/poll/finish` |
| `gallery.createAiPoll()` | `POST app.dcinside.com/api/aivote/create` |
| `gallery.aiPollDraft()` | `POST app.dcinside.com/api/aivote/draft` |
| `gallery.saveAiPollDraft()` | `POST app.dcinside.com/api/aivote/draft_save` |

## `dc.gallery(id).article(no).comments`

| 메서드 | 엔드포인트 |
| --- | --- |
| `article.comments.list()` | `GET app.dcinside.com/api/comment_new.php` |
| `article.comments.pages()` | `(위 메서드 사용)` |
| `article.comments.imageComments()` | `GET app.dcinside.com/api/img_comment_list` |
| `article.comments.search()` | `GET app.dcinside.com/api/search_comment` |
| `article.comments.write()` | `POST app.dcinside.com/api/comment_ok.php` |
| `article.comments.reply()` | `(위 메서드 사용)` |
| `article.comments.modify()` | `POST app.dcinside.com/api/comment_ok.php (mode=com_modify)` |
| `article.comments.modifyInfo()` | `POST app.dcinside.com/api/comment_modify` |
| `article.comments.writeVoice()` | `POST upload.dcinside.com/_app_upload.php` |
| `article.comments.delete()` | `POST app.dcinside.com/api/comment_del.php` |

## `dc.galleries` / `dc.gallery(id)`

| 메서드 | 엔드포인트 |
| --- | --- |
| `gallery.info()` | `POST app.dcinside.com/api/minor_info` (메인: `gall_info`) |
| `gallery.personProfile()` | `GET app.dcinside.com/api/person_profile` |
| `galleries.gallogCount()` | `GET app.dcinside.com/api/usergallogcnt` |
| `galleries.rank()` | `GET app.dcinside.com/api/gallery_rank` |
| `galleries.ranking()` | `GET json2.dcinside.com/json1/ranking_gallery.php`, `json1/{m,mi,pr}gallmain/*_ranking.php` |
| `galleries.hot()` | `GET json.dcinside.com/json0/gallmain/gallery_hot_day.php` 외 `*_hot.php` |
| `galleries.recommended()` | `GET json2.dcinside.com/json1/recommend/recommend_{…}.php` |
| `galleries.main()` | `GET json2.dcinside.com/json3/main_content.php` |
| `galleries.liveBest()` | `GET app.dcinside.com/bestcontent/livebest` |
| `galleries.categories()` | `GET json2.dcinside.com/json3/category_name.php` |
| `galleries.names()` | `GET json2.dcinside.com/json3/gall_name.php` |
| `gallery.pumInfo()` | `GET app.dcinside.com/api/pum/gall_info` |
| `article.pumHistory()` | `GET app.dcinside.com/api/pum/history` |
| `gallery.uploadRestriction()` | `GET app.dcinside.com/api/chk_upload_restriction` |

## `dc.gallog`

앱은 갤로그를 웹뷰로 엽니다. 아래는 모바일 웹 페이지입니다.

| 메서드 | 엔드포인트 |
| --- | --- |
| `gallog.url()` | `URL m.dcinside.com/gallog/{id}` |
| `gallog.home()` | `GET m.dcinside.com/gallog/{id}` |
| `gallog.posts()` | `GET m.dcinside.com/gallog/{id}?menu=G_all` (G, E, N, P) |
| `gallog.comments()` | `GET m.dcinside.com/gallog/{id}?menu=R_all` (R, D, I, L) |
| `gallog.scraps()` | `GET m.dcinside.com/gallog/{id}?menu=B` |
| `gallog.guestbook()` | `GET m.dcinside.com/gallog/{id}?menu=U` |
| `gallog.resolveGallery()` | `POST m.dcinside.com/gallog/list-direct` |

## `dc.search`

| 메서드 | 엔드포인트 |
| --- | --- |
| `search.search()` | `POST app.dcinside.com/api/_total_search_new.php` |

## `dc.notifications` / `dc.gallery(id).notifications`

| 메서드 | 엔드포인트 |
| --- | --- |
| `notifications.messages()` | `GET app.dcinside.com/api/alarm/message` |
| `notifications.messagePages()` | `(위 메서드 사용)` |
| `notifications.deleteMessages()` | `POST app.dcinside.com/api/alarm/del_message` |
| `notifications.deleteAllMessages()` | `POST app.dcinside.com/api/alarm/del_all_message` |
| `notifications.restoreMessages()` | `POST app.dcinside.com/api/alarm/restore` |
| `notifications.settings()` | `GET app.dcinside.com/api/alarm/setting` |
| `notifications.updateSettings()` | `POST app.dcinside.com/api/alarm/setting` |
| `gallery.notifications.setReceive()` | `POST app.dcinside.com/api/alarm/receive` |
| `gallery.notifications.articleConfig()` | `GET app.dcinside.com/api/alarm/get_article_config` |
| `notifications.articles()` | `GET app.dcinside.com/api/alarm/article` |
| `gallery.notifications.subscribeArticle()` | `POST app.dcinside.com/api/alarm/article` |
| `gallery.notifications.unsubscribeArticle()` | `POST app.dcinside.com/api/alarm/del_article` |
| `gallery.notifications.users()` | `GET app.dcinside.com/api/alarm/user` |
| `gallery.notifications.subscribeUser()` | `POST app.dcinside.com/api/alarm/user` |
| `gallery.notifications.unsubscribeUser()` | `POST app.dcinside.com/api/alarm/del_user` |
| `gallery.notifications.keywords()` | `GET app.dcinside.com/api/alarm/keyword` |
| `gallery.notifications.subscribeKeyword()` | `POST app.dcinside.com/api/alarm/keyword` |
| `gallery.notifications.unsubscribeKeyword()` | `POST app.dcinside.com/api/alarm/del_keyword` |
| `gallery.notifications.unsubscribeAllKeywords()` | `POST app.dcinside.com/api/alarm/del_keyword_all` |
| `notifications.recommends()` | `GET app.dcinside.com/api/alarm/recomm` |
| `gallery.notifications.subscribeRecommend()` | `POST app.dcinside.com/api/alarm/recomm` |
| `gallery.notifications.unsubscribeRecommend()` | `POST app.dcinside.com/api/alarm/del_recomm` |
| `notifications.notices()` | `GET app.dcinside.com/api/alarm/notify` |
| `gallery.notifications.subscribeNotice()` | `POST app.dcinside.com/api/alarm/notify` |
| `gallery.notifications.unsubscribeNotice()` | `POST app.dcinside.com/api/alarm/del_notify` |
| `gallery.notifications.subscribeComment()` | `POST app.dcinside.com/api/comment_del.php` |
| `gallery.notifications.minorNotification()` | `POST app.dcinside.com/alarm/minor-notification` |
| `gallery.notifications.confirmMinorNotification()` | `POST app.dcinside.com/alarm/minor-notificationconfirm` |

## `dc.user` / `dc.gallery(id)`

| 메서드 | 엔드포인트 |
| --- | --- |
| `user.myGalleries()` | `POST app.dcinside.com/api/mygall.php` |
| `gallery.addFavorite()` | `POST app.dcinside.com/api/mygall_modify.php` |
| `user.sortFavorites()` | `POST app.dcinside.com/api/mygall_modify.php` |
| `user.clearFavorites()` | `POST app.dcinside.com/api/mygall_modify.php` |
| `user.managedGalleries()` | `POST app.dcinside.com/api/mymanageGallChk` |
| `user.joinedMiniGalleries()` | `POST app.dcinside.com/api/myminijoinGallChk` |
| `gallery.joinMini()` | `POST app.dcinside.com/api/memberjoin` |
| `gallery.confirmMiniJoin()` | `POST app.dcinside.com/api/memberjoin_ok` |
| `gallery.cancelMiniJoin()` | `POST app.dcinside.com/api/memberjoincancel` |
| `gallery.quitMini()` | `POST app.dcinside.com/api/memberout_ok` |
| `user.hitcon()` | `POST m.dcinside.com/aside/usehitcon` |
| `user.scrapFolders()` | `POST app.dcinside.com/api/scrap-folder` |
| `user.editScrapFolder()` | `POST app.dcinside.com/api/edit-scrap-folder` |
| `user.deleteScrapFolder()` | `POST app.dcinside.com/api/delete-scrap-folder` |
| `user.sortScrapFolder()` | `POST app.dcinside.com/api/sort-scrap-folder` |
| `user.moveScrap()` | `POST app.dcinside.com/api/move-scrap` |
| `user.addScrap()` | `POST app.dcinside.com/api/share-scrap` |
| `user.addScraps()` | `POST app.dcinside.com/api/share-scrap-multi` |
| `user.deleteScrap()` | `POST app.dcinside.com/api/del-scrap` |

## `dc.gallery(id).management`

| 메서드 | 엔드포인트 |
| --- | --- |
| `gallery.management.setNotice()` | `POST app.dcinside.com/api/_manager_request.php` |
| `gallery.management.setRecommend()` | `POST app.dcinside.com/api/_manager_request.php` |
| `gallery.management.bump()` | `POST app.dcinside.com/api/_manager_request.php` |
| `gallery.management.changeHeadText()` | `POST app.dcinside.com/api/_manager_request.php` |
| `gallery.management.reorderNotices()` | `POST app.dcinside.com/api/_manager_request.php` |
| `gallery.management.fixToday()` | `POST app.dcinside.com/api/fixtoday` |
| `gallery.management.blockImage()` | `POST app.dcinside.com/management/{minor,mini,person}/blockImg/{id}` |
| `gallery.management.clearImageBlock()` | `POST app.dcinside.com/management/{minor,mini,person}/blockImgClear/{id}` |
| `gallery.management.history()` | `POST app.dcinside.com/api/managehistory` |
| `gallery.management.managerInfo()` | `POST app.dcinside.com/api/manager_info` |
| `gallery.management.entrust()` | `POST app.dcinside.com/api/manager_entrust` |
| `gallery.management.respondAppointment()` | `POST app.dcinside.com/minor/minor-appointagreemanager` |
| `gallery.management.settingsUrl()` | `URL m.dcinside.com/management/{minor,mini,person}/main/{id}` (메인: `gall.dcinside.com/management/mobile`) |
| `gallery.management.blockUserUrl()` | `URL m.dcinside.com/api/minor_avoid` |

## `dc.dccons`

| 메서드 | 엔드포인트 |
| --- | --- |
| `dccons.list()` | `POST app.dcinside.com/api/dccon.php (type=list)` |
| `dccons.recent()` | `POST app.dcinside.com/api/dccon.php (type=recent)` |
| `dccons.detail()` | `POST app.dcinside.com/api/dccon.php (type=package_detail)` |
| `dccons.buy()` | `POST app.dcinside.com/api/dccon.php (type=buy_dccon)` |
| `dccons.insert()` | `POST app.dcinside.com/api/dccon.php (type=insert)` |
| `dccons.settings()` | `POST app.dcinside.com/api/dccon.php (type=setting)` |
| `dccons.saveSettings()` | `POST app.dcinside.com/api/dccon.php (type=setting_save)` |
| `dccons.bigDccon()` | `POST app.dcinside.com/api/dccon.php (type=chk_bigdccon)` |
| `dccons.deletePackages()` | `POST app.dcinside.com/api/dccon/del` |
| `dccons.folders()` | `GET app.dcinside.com/api/dccon/folder` |
| `dccons.addFolder()` | `POST app.dcinside.com/api/dccon/folder/add` |
| `dccons.deleteFolder()` | `POST app.dcinside.com/api/dccon/folder/del` |
| `dccons.updateFolder()` | `POST app.dcinside.com/api/dccon/folder/update` |
| `dccons.updateFolderList()` | `POST app.dcinside.com/api/dccon/folder/update-list` |
| `dccons.addToFolder()` | `POST app.dcinside.com/api/dccon/folder-item/add` |
| `dccons.removeFromFolder()` | `POST app.dcinside.com/api/dccon/folder-item/del` |
| `dccons.search()` | `POST app.dcinside.com/api/dccon/search` |
| `dccons.aliasIcons()` | `POST app.dcinside.com/api/dccon/alias-icon` |
| `dccons.tab()` | `POST app.dcinside.com/api/dccon/tab` |
| `dccons.tabItems()` | `POST app.dcinside.com/api/dccon/tab-item` |

## `dc.uploads` / `dc.gallery(id).uploads`

| 메서드 | 엔드포인트 |
| --- | --- |
| `uploads.images()` | `POST upload.dcinside.com/upload_img_auto.php` |
| `gallery.uploads.movie()` | `POST m4up4.dcinside.com/movie_upload_v1.php` |
| `gallery.uploads.movieInfo()` | `POST app.dcinside.com/movie/insert-mvinfo` |
| `gallery.uploads.modifyMovieInfo()` | `POST app.dcinside.com/movie/modify-mvinfo` |
| `gallery.uploads.voice()` | `POST upload.dcinside.com/_app_vr_board.php` |
| `uploads.voiceDownload()` | `POST m.dcinside.com/voice/download` |

## `dc.autoImages`

| 메서드 | 엔드포인트 |
| --- | --- |
| `autoImages.list()` | `GET app.dcinside.com/api/autozzal/list` |
| `autoImages.galleries()` | `GET app.dcinside.com/api/autozzal/my_list` |
| `autoImages.myImages()` | `GET app.dcinside.com/api/autozzal/my_list` |
| `autoImages.setting()` | `POST app.dcinside.com/api/autozzal/setting` |
| `autoImages.setMain()` | `POST app.dcinside.com/api/autozzal/main_image` |
| `autoImages.add()` | `POST app.dcinside.com/api/autozzal/insert` |
| `autoImages.remove()` | `POST app.dcinside.com/api/autozzal/delete` |
| `autoImages.removeMine()` | `POST app.dcinside.com/api/autozzal/my_delete` |

## `dc.app`

| 메서드 | 엔드포인트 |
| --- | --- |
| `app.check()` | `GET json2.dcinside.com/json0/app_check_A_rina_one_new.php` |
| `app.updateNotice()` | `GET json2.dcinside.com/json0/update_notice_A_rina_one_new.php` |
| `app.notice()` | `GET json2.dcinside.com/json0/app_dc_notice_one_new.php` |

## 인증

| 단계 | 엔드포인트 |
| --- | --- |
| checkin | `POST android.clients.google.com/checkin` |
| Firebase | `POST firebaseinstallations.googleapis.com/v1/projects/dcinside-b3f40/installations` |
| GCM | `POST android.apis.google.com/c2dm/register3` |
| 날짜 토큰 | `GET json2.dcinside.com/json0/app_check_A_rina_one_new.php` |
| app_id | `POST msign.dcinside.com/auth/mobile_app_verification` |
| 로그인 | `POST msign.dcinside.com/api/login` |
