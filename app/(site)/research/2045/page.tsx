import type { Metadata } from "next";
import type { ReactNode } from "react";
import { research2045 as d } from "@/data/research2045";
import { ReportTabs } from "@/components/research2045/ReportTabs";
import { Bars, DotStrip, MEMBER, Slope, Stat, VIRTUAL, Verdicts } from "@/components/research2045/Charts";
import s from "./report.module.css";

const TITLE = "광복100년(2045) 대한민국 비전과 과제 선정을 위한 예비 연구";
const PDF = "https://www.korea2045.org/docs/report/gwangbok100-2026-report.pdf";
const ARCHIVE = "https://www.korea2045.org/archive#report";

const META_TITLE = "광복100년(2045) 대한민국 비전과 과제 선정을 위한 예비 연구";
const META_DESC = "회원 88명과 AI 가상 국민 1,000명에게 물은 2045년 대한민국의 과제. 광복100년국민동행 발행, 지방자치혁신연구원 연구 수행.";
const OG_IMAGE = { url: "/research/2045/og-cover.png", width: 1200, height: 630, alt: "예비 연구 결과 보고서 표지" };

export const metadata: Metadata = {
  title: "2045 예비 연구 결과 - 지방자치혁신연구원",
  description: META_DESC,
  openGraph: {
    title: META_TITLE,
    description: META_DESC,
    url: "/research/2045",
    siteName: "지방자치혁신연구원",
    type: "article",
    locale: "ko_KR",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESC,
    images: [OG_IMAGE.url],
  },
};

const t = d.tables;
const pct = (v: string) => Number(v.replace("%", ""));
const circled = (name: string) => name.split(" ")[0];
const shortName = new Map(t.areaRanks.rows.map((r) => [circled(r[0]), r[0]]));

function rich(text: string): ReactNode[] {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Table({ table }: { table: { title: string; header: readonly string[]; rows: readonly (readonly string[])[]; notes: readonly string[] } }) {
  return (
    <div className={s.tableWrap}>
      <table className={s.table}>
        <caption>{table.title}</caption>
        <thead>
          <tr>
            {table.header.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={i}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {table.notes.map((n) => (
        <p key={n} className={s.note}>
          {n}
        </p>
      ))}
    </div>
  );
}

function Section({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={s.section} aria-labelledby={`${id}-title`}>
      <div className={s.sectionHead}>
        <span className={s.kicker}>{kicker}</span>
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

const memberAreaBars = t.areaScores.rows.map((r, i) => ({ label: r[0], value: Number(r[4]), display: `${r[4]}점`, muted: i > 2 }));
const virtualAreaBars = t.vcAreas.rows.map((r, i) => ({
  label: shortName.get(circled(r[1])) ?? r[1],
  value: Number(r[2]),
  display: `${r[2]}점`,
  muted: i > 2,
}));
const conditionBars = t.conditions.rows.map((r) => ({ label: r[0], value: Number(r[1]), display: `${r[2]} (${r[1]}건)` }));
const slopeRows = t.areaRanks.rows.map((r) => ({ area: r[0], member: Number(r[1].replace(/\D.*$/, "")), memberLabel: r[1].replace("(공동)", "*"), virtual: Number(r[2]) }));
const judged = t.taskVerdicts.rows
  .filter((r) => r[4] !== "참고")
  .map((r) => ({ task: r[0].replace(/\s*\(.*\)$/, ""), share: pct(r[3]), display: r[3], verdict: r[4] }));
const unjudged = t.taskVerdicts.rows.filter((r) => r[4] === "참고");

const findings = [
  {
    href: "#areas",
    title: "회원 패널은 ① 민주공화국, ② 평화국가, ③ 생명·생태를 먼저 꼽았다.",
    body: "주영역 응답자가 5명 이상인 네 영역의 12개 과제를 판정한 결과 수렴이 10개, 부분 수렴이 2개였고 미수렴은 없었다. 수렴은 과제가 중요하다는 데 응답이 모였다는 뜻이지 해법에 대한 합의는 아니다.",
    visual: <Bars rows={memberAreaBars} max={2.2} color={MEMBER} caption="회원 패널 2라운드(53명) 영역 순위 점수. 1위 3점·2위 2점·3위 1점의 합을 53명으로 나눈 값" />,
  },
  {
    href: "#conditions",
    title: "법·제도로 이어지는 데 가장 부족한 것은 정부 임기를 넘는 정치적 협력이다.",
    body: "과제가 법·제도로 이어지는 데 가장 부족한 조건을 물은 답변 159건(회원 53명이 주영역 과제 3개씩 답함) 가운데 정부 임기를 넘는 정치적 협력이 73건(46%), 해결 방법에 대한 사회적 합의가 49건(31%)이었다.",
    visual: <Bars rows={conditionBars.slice(0, 4)} max={80} color={MEMBER} caption="회원 패널 2라운드, 159건 중 응답 수 상위 4개 조건" />,
  },
  {
    href: "#areas",
    title: "가상 국민은 ⑨ 삶의 질과 미래세대, ④ 포용경제와 산업혁신, ⑤ 인구·돌봄·교육을 상위에 두었다.",
    body: "가장 중요하게 본 과제는 청년세대 연금·복지 신뢰였다. 가상 국민 안에서 집단에 따라 순위가 크게 달라진 경우는 ⑦ 과학기술과 디지털 전환의 과제에서 가장 많았다(26건 중 15건).",
    visual: <Bars rows={virtualAreaBars} max={2.2} color={VIRTUAL} caption="AI 가상 국민 1,000명 영역 순위 점수. 가상 국민 순위는 반응 추정이며 가설이다" />,
  },
  {
    href: "#areas",
    title: "두 집단의 영역 순위는 거의 반대였다.",
    body: "회원이 1~3위로 놓은 영역을 가상 국민은 7~9위로 놓았다. 양쪽이 모두 높게 본 과제는 저출생·고령사회 대응, 학교 민주시민교육, 소득·자산 불평등 완화였다.",
    visual: <Stat value="-0.65" caption="두 조사의 영역 순위상관계수. 같은 순서이면 +1, 정반대이면 -1" />,
  },
  {
    href: "#review",
    title: "2027년 시민공론화에서 검토할 과제 8개를 골랐다.",
    body: "두 조사의 순위 차이를 기준으로 고른 과제 6개와 회원이 새로 제안한 과제 2개이다. 순위 차이가 곧 의견 대립을 뜻하지는 않는다.",
    visual: <Stat value="8" unit="개 과제" caption="순위 차이 기준 6개 + 회원 제안 2개" />,
  },
  {
    href: "#virtual",
    title: "AI 가상 국민은 집단 차이를 실제보다 크게 나타냈다.",
    body: "가상 국민 채점은 조사 전에 정한 점검 기준 여섯 가지를 모두 통과했다. 그러나 실제 조사에서 집단 차이가 거의 없던 13가지 비교 가운데 10가지에서 뚜렷한 차이가 나타났다. 그래서 가상 국민 결과는 국민 의견의 추정치가 아니라 실제 시민에게 확인할 질문을 만드는 자료로 쓴다.",
    visual: <DotStrip total={13} filled={10} caption="실제로는 차이가 거의 없던 13가지 비교 가운데 가상 국민이 뚜렷한 차이를 나타낸 10가지(채운 원)" />,
  },
];

const citeText = `사단법인(준) 광복100년국민동행(2026). 「${TITLE} 결과 보고서」. 연구 수행 지방자치혁신연구원.`;
const bibtex = `@techreport{gwangbok100_2026,
  title       = {${TITLE} 결과 보고서},
  author      = {{지방자치혁신연구원}},
  institution = {사단법인(준) 광복100년국민동행},
  year        = {2026},
  month       = {12},
  url         = {${ARCHIVE}}
}`;

export default function Research2045Page() {
  return (
    <article className={`wrap ${s.page}`}>
      <header className={s.hero}>
        <div className={s.heroText}>
        <p className={s.eyebrow}>연구 결과 · 2026. 12.</p>
        <h1>{TITLE}</h1>
        <p className={s.lead}>회원 88명과 AI 가상 국민 1,000명에게 물은 2045년 대한민국의 과제</p>
        <dl className={s.credits}>
          <div>
            <dt>발행</dt>
            <dd>사단법인(준) 광복100년국민동행</dd>
          </div>
          <div>
            <dt>연구 수행</dt>
            <dd>지방자치혁신연구원</dd>
          </div>
          <div>
            <dt>조사 기간</dt>
            <dd>2026. 10. 26.~11. 18.</dd>
          </div>
        </dl>
        <div className={s.actions}>
          <a className="btn" href={PDF} target="_blank" rel="noopener">
            보고서 PDF (105쪽) ↗
          </a>
          <a className="textlink" href="#cite">
            인용하기
          </a>
        </div>
        </div>
        <figure className={s.video}>
          <video controls preload="none" poster="/research/2045/presentation-poster.jpg" width={1280} height={720}>
            <source src="/research/2045/presentation.mp4" type="video/mp4" />
            <track kind="captions" src="/research/2045/presentation.ko.vtt" srcLang="ko" label="한국어" default />
          </video>
          <figcaption>연구 결과 발표 영상(6분 18초, 내레이션과 자막)</figcaption>
        </figure>
      </header>

      <ReportTabs tabs={[
      { id: "findings", label: "핵심 발견", icon: "solar:lightbulb-bolt-linear", panel: (
      <Section id="findings" kicker="핵심 발견" title="여섯 가지로 본 연구 결과">
        <ol className={s.findings}>
          {findings.map((f, i) => (
            <li key={f.title} className={s.finding}>
              <div className={s.findingText}>
                <span className={s.findingNo}>{i + 1}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
                <a className="textlink" href={f.href} aria-label={`자세히: ${f.title}`}>
                  자세히
                </a>
              </div>
              <div className={s.findingVisual}>{f.visual}</div>
            </li>
          ))}
        </ol>
      </Section>
      ) },

      { id: "design", label: "연구 설계", icon: "solar:clipboard-list-linear", panel: (
      <Section id="design" kicker="연구 설계" title="같은 27개 과제를 두 집단에 따로 물었다">
        <div className={s.prose}>
          <p>
            9개 영역 27개 과제의 우선순위를 회원 패널과 AI 가상 국민에게 각각 물었다. 회원은 2라운드가 끝날 때까지 가상 국민 결과를 보지 않았고, 가상 국민 채점에는 회원 결과를 쓰지 않았다. 과제·문항·채점·판정 기준은 조사 전에 조사 설계서에 정해 두었다(사전 등록, 2026. 10. 4.).
          </p>
          <p>
            채점은 인공지능이 했고 조사 설계·채점 지시문·판정 기준·결과 해석은 연구책임자가 정했다. 이 연구는 과제 사이의 순위, 집단 사이의 차이, 수렴 여부만 제시하며 "국민의 몇 %가 찬성한다" 같은 절대 수준은 제시하지 않는다.
          </p>
        </div>
        <Table table={t.overview} />
      </Section>
      ) },

      { id: "areas", label: "영역 순위", icon: "solar:sort-vertical-linear", panel: (
      <Section id="areas" kicker="영역 순위" title="회원과 가상 국민의 영역 순위는 거의 반대였다">
        <div className={s.split}>
          <Slope rows={slopeRows} caption="왼쪽 회원 패널 2라운드(53명), 오른쪽 AI 가상 국민(1,000명). 순위가 4계단 이상 차이 나는 영역은 진한 선. *는 공동 5위" />
          <div className={s.prose}>
            <p>순위상관계수는 -0.65이다(1라운드 88명 기준 -0.48). 가운데 영역인 ⑥·⑧은 두 조사의 순위가 비슷하다.</p>
            <p>가상 국민 순위는 AI 가상 국민의 반응 추정이며 가설이다. 두 집단의 판단이 엇갈린 영역은 어느 쪽이 옳은지를 보여 주지 않는다.</p>
            <details className={s.details}>
              <summary>표로 보기</summary>
              <Table table={t.areaRanks} />
            </details>
          </div>
        </div>
      </Section>
      ) },

      { id: "verdicts", label: "수렴 판정", icon: "solar:checklist-minimalistic-linear", panel: (
      <Section id="verdicts" kicker="수렴 판정" title="판정한 12개 과제는 모두 수렴하거나 부분 수렴했다">
        <aside className={s.callout}>
          <strong>'수렴'의 뜻</strong>
          <p>
            중앙값 4점 이상, 4~5점 응답 70% 이상, 사분위 범위 1점 이하이면 수렴이다. 응답한 회원들의 판단이 '이 과제가 중요하다'는 쪽으로 모였다는 뜻이며, 국민동행의 조직 입장이나 특정 제도 개편안에 대한 지지가 아니다.
          </p>
        </aside>
        <Verdicts rows={judged} caption="회원 패널 2라운드 중요도에서 4~5점으로 답한 비율. 점선은 수렴(70%)과 부분 수렴(60%) 기준. 연한 막대는 부분 수렴. ②-R은 73%이지만 사분위 범위가 1점을 넘어(3.25~5) 부분 수렴이다" />
        <p className={s.prose}>
          주영역 응답자가 5명 미만인 다섯 영역의 15개 과제는 판정하지 않고 참고로만 두었다:{" "}
          {unjudged.map((r) => `${r[0].replace(/\s*\(.*\)$/, "")}(n=${r[1]})`).join(", ")}.
        </p>
        <details className={s.details}>
          <summary>27개 과제 표로 보기</summary>
          <Table table={t.taskVerdicts} />
        </details>
      </Section>
      ) },

      { id: "conditions", label: "법·제도화 조건", icon: "solar:scale-linear", panel: (
      <Section id="conditions" kicker="법·제도화 조건" title="부족한 것은 임기를 넘는 협력과 사회적 합의">
        <div className={s.split}>
          <Bars rows={conditionBars} max={80} color={MEMBER} caption="회원 패널 2라운드, 주영역 과제 3개씩 답한 159건" />
          <div className={s.prose}>
            <p>같은 159건에서 82%가 2035년 이전에 법·제도로 결론이 난다고 봤다.</p>
            <details className={s.details}>
              <summary>결론이 나는 시기 표로 보기</summary>
              <Table table={t.timing} />
            </details>
          </div>
        </div>
      </Section>
      ) },

      { id: "review", label: "2027년 시민공론화", icon: "solar:users-group-rounded-linear", panel: (
      <Section id="review" kicker="2027년 시민공론화" title="공론화에서 검토할 과제 8개">
        <p className={s.prose}>
          판단이 엇갈린 과제는 어느 쪽이 옳은지 가리지 않고, 실제 시민에게 우선순위와 이유를 다시 물어볼 과제로 묶었다. 순위 차이가 곧 의견 대립을 뜻하지는 않는다. 예를 들어 청년세대 연금·복지 신뢰는 가상 국민 1위였고, 이 과제를 평가한 회원 4명도 모두 중요하다고 답했다.
        </p>
        {d.reviewTasks.map((g) => (
          <div key={g.label} className={s.group}>
            <h3>{`${g.label}. ${g.title}`}</h3>
            <ul className={s.taskList}>
              {g.rows.map((r) => (
                <li key={r[0]}>
                  <span className={s.taskNo}>{r[0]}</span>
                  <strong>{r[1]}</strong>
                  <span className={s.taskWhy}>{r[3]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>
      ) },

      { id: "virtual", label: "AI 가상 국민", icon: "solar:cpu-linear", panel: (
      <Section id="virtual" kicker="AI 가상 국민" title="가상 국민은 얼마나 믿을 수 있나">
        <div className={s.prose}>
          <p>
            엔비디아가 공개한 한국인 가상 인구 자료(실존 인물 정보 없음)에서 시도·성별·연령 구성을 실제 비율에 맞춰 1,000명을 뽑았다. 인공지능이 인물마다 나이·직업·가족·사는 형편을 읽고 그 사람이라면 어떻게 답할지 추정해 점수를 매겼다.
          </p>
          <p>
            점검을 통과했다는 것은 채점이 흔들리지 않았고 집단 사이 차이의 방향이 실제 조사와 대체로 맞았다는 뜻이며, 가상 국민의 답이 실제 국민의 답이라는 뜻은 아니다.
          </p>
        </div>
        <Table table={t.checks} />
        <ul className={s.bullets}>
          {d.caveats.map((c) => (
            <li key={c}>{rich(c)}</li>
          ))}
        </ul>
      </Section>
      ) },

      { id: "limits", label: "연구의 한계", icon: "solar:danger-triangle-linear", panel: (
      <Section id="limits" kicker="연구의 한계" title="이 결과를 읽을 때 알아야 할 것">
        <div className={s.prose}>
          {d.limits.map((b, i) =>
            b.kind === "h" ? (
              <h3 key={i}>{b.text}</h3>
            ) : b.kind === "ul" ? (
              <ul key={i} className={s.bullets}>
                {b.items.map((it) => (
                  <li key={it}>{rich(it)}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{rich(b.text)}</p>
            ),
          )}
        </div>
      </Section>
      ) },

      { id: "cite", label: "내려받기와 인용", icon: "solar:download-minimalistic-linear", panel: (
      <Section id="cite" kicker="내려받기와 인용" title="보고서와 집계 자료">
        <div className={s.split}>
          <ul className={s.downloads}>
            <li>
              <a className="textlink" href={PDF} target="_blank" rel="noopener">
                결과 보고서 PDF ↗
              </a>
              <small>본문·자료편 합본 105쪽, 광복100년국민동행 자료실</small>
            </li>
            <li>
              <a className="textlink" href="/research/2045/area_ranks.csv" download>
                영역 순위 CSV
              </a>
              <small>〈표 5-1〉·〈부록 표 F-2〉</small>
            </li>
            <li>
              <a className="textlink" href="/research/2045/task_ranks.csv" download>
                과제별 판정과 순위 CSV
              </a>
              <small>〈부록 표 F-4〉·〈부록 표 F-9〉</small>
            </li>
            <li>
              <a className="textlink" href="/research/2045/conditions.csv" download>
                법·제도화에 부족한 조건 CSV
              </a>
              <small>〈표 4-5〉</small>
            </li>
            <li>
              <a className="textlink" href="/research/2045/law_timing.csv" download>
                법·제도로 결론이 나는 시기 CSV
              </a>
              <small>〈표 4-4〉</small>
            </li>
          </ul>
          <div className={s.cite}>
            <h3>인용</h3>
            <p>{citeText}</p>
            <pre>{bibtex}</pre>
          </div>
        </div>
      </Section>
      ) },

      { id: "people", label: "연구진", icon: "solar:user-id-linear", panel: (
      <Section id="people" kicker="연구진" title="연구 수행 기관과 문의">
        <div className={s.narrow}>
          <dl className={s.people}>
            <div>
              <dt>연구 수행</dt>
              <dd>
                지방자치혁신연구원 <a className="textlink" href="/about">연구원 소개</a>
              </dd>
            </div>
            <div>
              <dt>연구책임</dt>
              <dd>원성묵 원장</dd>
            </div>
            <div>
              <dt>발행</dt>
              <dd>
                사단법인(준) 광복100년국민동행{" "}
                <a className="textlink" href={ARCHIVE} target="_blank" rel="noopener">
                  자료실 ↗
                </a>
              </dd>
            </div>
            <div>
              <dt>문의</dt>
              <dd>
                <a className="textlink" href="/contact">
                  연구 의뢰·문의
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </Section>
      ) },
      ]} />
    </article>
  );
}
