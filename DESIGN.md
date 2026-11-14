# Design: 지방자치혁신연구원 홈 (home.jachiai.kr)

이 사이트의 고정된 디자인 시스템이다. Hallmark 실행은 이 파일부터 읽고, 모든 페이지가 이것을 공유한다. 바꿀 때는 의도적으로 바꾼다.

**상위 기준은 `lairi-design-system`(연구원 공용)이다.** 색·워드마크·본문 글꼴·CTA 모양은 거기서 물려받는다. 이 파일은 홈에만 적용되는 구성 규칙과, 공용 기준과 다르게 정한 점을 적는다. (2026-11-14 hallmark 리뉴얼로 신설)

## System
- Genre: editorial
- Shape: 홈 = Index-First(히어로 → 대표 연구 → 연구 분야 → 대표 서비스 → 슬로건 띠 → 원장 → 연구 실적), 하위 페이지 = Long Document(제목과 한 문장 → 굵은 괘선 아래 칸 나눈 목록)
- Theme: brand (LAIRI)
- Signature: 연구원이 직접 운영하는 서비스 세 개(자치아이·웹툰연수원·혁신뉴스)의 실제 화면. 창틀 그림 없이 화면과 이름·주소만.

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
- 하위 페이지마다 h1 하나.

## 공용 기준과 다른 점 (공용 기준 개정 후보)
- **제목 글꼴 Hahmlet**: 공용 기준은 Pretendard 단일. 홈은 11-13부터 Hahmlet 제목.
- **머리말(eyebrow) 없음**: 공용 기준의 "Eyebrow 600·CAPS·자간 0.2em, 구분자 가운뎃점"을 홈에서는 쓰지 않는다(hallmark Floor).
- **CTA 초록 700**: 공용 기준 primary CTA는 green-600. 흰 글자 대비(3.3:1)가 모자라 700을 쓴다.
- **서비스 메뉴 외부 링크 ↗**: 원장 결정(11-14)으로 유지.

## Motion
- Character: still. hover·active 색과 1px 눌림만, 140ms. reduced motion에서 즉시.

## Exports
토큰은 `app/globals.css`. 페이지 공용 스타일은 `src/components/page.module.css`, 홈은 `app/(site)/home.module.css`.
