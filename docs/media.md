# 미디어

## 업로드 `dc.uploads`

```ts
await dc.uploads.images([Bun.file("a.png"), Bun.file("b.png")]); // upload_img_auto.php

// 동영상: 업로드 → 정보 등록 → write({movies})
await dc.gallery("programming").uploadRestriction("movie");
const video = await dc.gallery("programming").uploads.movie(Bun.file("clip.mp4"));
await dc.gallery("programming").uploads.movieInfo({thumbnail, width: 1280, height: 720, description: "설명"});
await dc.gallery("programming").uploads.modifyMovieInfo({token, movieNo, description: "수정"});

// 보이스
await dc.gallery("programming").uploads.voice(new File([bytes], "voice.m4a"), {name: "ㅇㅇ", downloadable: true});
await dc.uploads.voiceDownload(vr);
```

## 자동짤 `dc.autoImages`

글 쓸 때 자동으로 붙는 이미지입니다. 로그인이 필요합니다. 갤러리를 생략하면 "전체 기본"(앱의 `X`)입니다.

```ts
const uploaded = await dc.uploads.images([Bun.file("zzal.png")]);

await dc.autoImages.add([imageUrl], "programming");
await dc.autoImages.list("programming");
await dc.autoImages.setMain(imageUrl, "programming");
await dc.autoImages.setting(true, {gallery: "programming"});              // 사용
await dc.autoImages.setting(true, {gallery: "programming", random: true}); // 랜덤
await dc.autoImages.remove([imageUrl], "programming");

await dc.autoImages.galleries();  // 자동짤을 쓰는 갤러리
await dc.autoImages.myImages();   // 내가 올린 전체
await dc.autoImages.removeMine([imageUrl]);
```
