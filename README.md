# 놀로 라인 — line.knollo.store

설채현 수의사가 만든 영양제와 노령견 케어를 나이와 고민으로 안내하는 정적 사이트입니다.
GitHub Pages로 배포하고, `line.knollo.store`(Route 53 CNAME → kaiden-web.github.io)로 연결합니다.

```
index.html            영양제 + 노령견 한 페이지 (?age=senior 를 붙이면 10살 이상으로 열림)
html/
  compare.html        열 가지 영양제 비교표
  supplements.html    예전 주소 → index.html
  senior.html         예전 주소 → index.html?age=senior
  oral.html           구강 라인 (지금은 메뉴에서 숨김, 주소로는 열림)
css/                  화면 모양 (pretendard.css는 글꼴 연결)
js/                   고민 고르기, 급여량 계산, 구매 링크, 클릭 기록
static/images/        제품·수의사 사진 (webp)
static/fonts/         Pretendard 글꼴
CNAME                 GitHub Pages 사용자 도메인 (line.knollo.store)
```

- 모든 경로는 상대 경로입니다.
- 구매 버튼 주소는 `js/links.js`에 모여 있습니다.
- 아이콘은 HTML/CSS 안의 SVG입니다.
- 후기 수·별점은 2026년 12월 10일 놀로 스토어 기준 숫자로 고정돼 있습니다.
