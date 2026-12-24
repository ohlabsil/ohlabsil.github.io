# ohlabsil.github.io

오랩실 홈페이지. AI의 사용자에서, 저자로 — 직접 실험하고 결과를 논문으로 남기는 AI research community.

- 공개 주소: https://ohlabsil.github.io
- 정적 페이지 두 장. 빌드 도구 없음 — 파일을 고쳐 push하면 반영됩니다.
  - `index.html` 첫 화면 / `orak/01/index.html` 오락실 1회 순서
  - `assets/site.css` · `assets/site.js` 두 페이지 공용. 고치면 두 페이지의 `?v=` 숫자를 같이 올립니다.

## 링크 미리보기

- 카카오톡·슬랙 등 공유 미리보기는 `<head>`의 `og:*`·`twitter:*` 태그와 `og.png`(1200×630)를 씁니다.
- 첫 화면 문구를 바꾸면 `og/card.html`도 같이 고친 뒤 1200×630으로 캡처해 `og.png`를 덮어씁니다.

## 사람 추가

- 지도교수(`#professor`): `.professor` 한 행
- 어드바이저(`#advisor`): `.advisors` 안의 `.advisor` 카드. 가나다순. 「함께하는 사람」 숫자에는 세지 않습니다.
- 리드 · 코어: `.members` 안의 `.member` 카드
- 멤버를 추가하면 `data-count-members` 안의 숫자도 같이 올립니다(크롤러는 스크립트 집계를 못 읽음)
- 멤버: `.roster` 안에 `<details class="roster-row" open>` 한 칸. 모바일에선 이름만 보이고 누르면 펼쳐짐(명부형 3칸 그리드, 태블릿 2칸·모바일 1칸, 선은 자동). 코어로 올라가면 칸을 지우고 카드로 옮깁니다.

## 연구 · 보도 추가

- 연구(`#research`): `.papers` 안에 `.paper` 카드 하나. 첫 화면 숫자 「세미나 논문 발표」도 같이 고칩니다.
- 보도(`#press`): `.log-row` 한 줄

## 오락실 회차 추가

1. `orak/01/`을 `orak/02/`로 복제해 순서·제목·설명·canonical을 고칩니다.
2. `index.html` `#offline`의 `.round`에 일정을 적고, 신청을 받을 땐 `btn btn-ink round-apply` 버튼을 넣습니다.
3. 끝나면 버튼을 빼고 `sitemap.xml`에 새 주소를 추가합니다.

## 남은 할 일

- [x] 모임 요일 · 시간 확정 — 격주 토요일 저녁 7시 – 9시
- [ ] 「요즘」에 실제 활동 추가 — `.log` 안에 `.log-row`를 최신순으로 쌓으면 됩니다

「요즘」이 이 페이지에서 유일하게 손이 가는 칸입니다. 마지막 갱신이 오래되면
모임이 멈춘 것으로 읽히니, 모일 때마다 한 줄씩 올리는 편이 좋습니다.
