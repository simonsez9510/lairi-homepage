# Design: 지방자치혁신연구원 홈 (home.jachiai.kr)

이 사이트의 고정된 디자인 시스템이다. Hallmark 실행은 이 파일부터 읽고, 모든 페이지가 이것을 공유한다. 바꿀 때는 의도적으로 바꾼다.

**상위 기준은 `lairi-design-system`(연구원 공용)이다.** 색·워드마크·본문 글꼴·CTA 모양은 거기서 물려받는다. 이 파일은 홈에만 적용되는 구성 규칙과, 공용 기준과 다르게 정한 점을 적는다. (2026-11-14 hallmark 리뉴얼로 신설)

## System
- Genre: editorial
- Shape: 홈은 소개와 실적 숫자 → 함께한 기관 → 맡길 수 있는 일 → 대표 연구 → 대상별 교육 → 본지 최신 기사 → 원장·연구진 → 상담 신청 순서다. 하위 화면은 제목과 한 문장 아래에 괘선으로 나눈 목록이나 표를 둔다.
- Theme: brand (LAIRI)
- Signature: 첫 구역에 연구원이 운영하는 지방자치혁신뉴스·자치아이·웹툰연수원의 실제 화면을 이름·주소와 함께 배치한다. 작은 화면에서는 실적 숫자와 상담 링크 아래에 둔다.

## Tokens
`app/globals.css`의 `:root`가 정본이다. Tailwind `@theme`의 `civic-*` 이름은 이 토큰을 가리키는 별칭으로만 남긴다.
```css
:root {
  --color-paper: #f8fafc;        /* slate-50, 공용 기준대로 slate만 (따뜻한 회색 쓰지 않음) */
  --color-sheet: #fcfdfc;        /* 히어로·원장·바닥글 바탕 */
  --color-ink: #0f172a;          /* slate-900 */
  --color-ink-2: #334155;  --color-muted: #475569;  --color-rule: #e2e8f0;
  --color-accent: #15803d;       /* LAIRI green-700: 글자·링크·CTA 채움 (흰 글자 대비 5:1) */
  --color-accent-mark: #16a34a;  /* green-600: 밑줄 같은 글자 아닌 표시만 */
  --color-night: #0f172a;  --color-night-accent: #4ade80;   /* 어두운 띠(슬로건·문의) */
  --font-display: Hahmlet;       /* h1~h3만 */
  --font-body: Pretendard;       /* 그 밖 전부 */
}
```
간격 `--space-1`~`--space-30`(4px 단위), 구역 간격 `--section-gap` 120px(태블릿 80, 모바일 64).

## 구성 규칙
- 섹션은 굵은 윗괘선(2px 잉크) + 큰 제목(Hahmlet) + 오른쪽 링크로 연다.
- 목록은 카드가 아니라 괘선으로 나눈 칸. 아이콘 타일·그림자 카드·카드 안 카드 금지.
- 워드마크: 공용 기준 시안1 CSS(검은 테두리 + 검은 상자 「지방자치」 + 「혁신연구원」). 헤더 18px, 바닥글 22px.
- CTA는 pill, 초록 채움 1종. 보조 행동은 밑줄 링크(`.textlink`).
- 메타 정보(유형·연도·기관)는 가운뎃점으로 잇지 않고 항목별로 띄운다.
- 화면마다 h1 하나. 홈은 소개 한 문장과 집계 기간, 의뢰받은 연구·의뢰 기관·그중 지방의회 수를 함께 보여 준다. 기관명은 글자로 쓴다.
- 주요 메뉴는 연구용역·자문, 교육·강의, AI 의정지원, 뉴스·자료, 연구원 순서다. 하위 메뉴와 상위 화면에서 연구 실적·연구 분야·연구진을 찾을 수 있다. 좁은 화면에서도 상담 신청을 표시한다.
- 교육은 대상별로 묶어 과정과 진행 형식을 비교한다. 상세는 대상 → 결과물 → 진행 형식 → 교육 내용 → 상담 신청 순서다.
- 상담은 유형별 선택 항목과 공통 입력을 구분하고, 전화와 메일을 함께 표시한다.

## 공용 기준 개정 반영 (2026-11-14)
홈에서 정한 4가지(제목 Hahmlet, 머리말 없음, CTA green-700, 메뉴 외부 링크 ↗)를 `lairi-design-system`에 반영했다(805a0c6). 지금은 홈과 공용 기준 사이에 다른 점이 없다.

## Motion
- Character: still. hover·active 색과 1px 눌림만, 140ms. reduced motion에서 즉시.

## Exports
토큰은 `app/globals.css`. 페이지 공용 스타일은 `src/components/page.module.css`, 홈은 `app/(site)/home.module.css`.
