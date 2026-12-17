# 관리 `dc.gallery(id).management`

로그인과 해당 갤러리 매니저 권한이 필요합니다. 미니/인물 갤러리는 `mi$`/`pr$` 접두사로 구분합니다.

## 글 관리 (`_manager_request.php`)

```ts
await dc.gallery("mi$abc").management.setNotice(123);       // 공지 지정/해제
await dc.gallery("mi$abc").management.setRecommend(123);    // 개념글 지정/해제
await dc.gallery("mi$abc").management.bump(123);            // 끌어올리기
await dc.gallery("mi$abc").management.changeHeadText(123, 2);
await dc.gallery("mi$abc").management.reorderNotices(123, [130, 125, 123]);
await dc.gallery("mi$abc").management.fixToday(123);
```

## 이미지 차단

```ts
await dc.gallery("mi$abc").management.blockImage(123, {rel1, rel2, imgSrc, subject});
await dc.gallery("mi$abc").management.clearImageBlock({rel1, rel2});
```

`rel1`/`rel2`는 글 이미지의 `data-rel1`/`data-rel2` 값입니다(`view_main.pum_info`와 본문 이미지 속성에 있음).

## 이용자 차단

차단은 앱처럼 웹페이지 주소로 합니다.

```ts
await dc.gallery("mi$abc").management.blockUserUrl(123, 456);
await dc.gallery("mi$abc").management.settingsUrl();                 // 갤러리 관리 페이지
await dc.gallery("programming").management.settingsUrl({main: true});
```

## 매니저

```ts
await dc.gallery("mi$abc").management.history({category: "avoid", page: 1, mine: false});
await dc.gallery("mi$abc").management.managerInfo();
await dc.gallery("mi$abc").management.entrust("위임 메모");
await dc.gallery("mi$abc").management.respondAppointment(mode, true);
```
