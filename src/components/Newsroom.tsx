import { links, newsCards } from "@/data/home";
import p from "./page.module.css";
import { SectionHeader } from "./SectionHeader";

export function Newsroom() {
  return (
    <section className="wrap" id="news" aria-labelledby="news-title">
      <SectionHeader
        id="news-title"
        title="지방자치혁신뉴스"
        copy="연구의 깊이와 뉴스의 속도를 결합한 지방자치 전문 매체. 정책 브리프와 데이터 분석, 지역 혁신 사례를 꾸준히 발행합니다."
      />
      <div className={`${p.cols} ${p.cols2} ${p.ruled}`}>
        {newsCards.map((card) => (
          <article key={card.number} className={p.cell}>
            <span className={p.number}>{card.number}</span>
            <h2>{card.title}</h2>
            <p>{card.copy}</p>
          </article>
        ))}
      </div>
      <p style={{ marginBlockStart: "var(--space-8)" }}>
        <a className="textlink" href={links.news} target="_blank" rel="noopener noreferrer">
          jachinews.kr 바로가기<span className="sr-only"> (새 창)</span>
        </a>
        <span aria-hidden="true">{" · "}</span>
        <a className="textlink" href="/archive">
          지난 기사 아카이브
        </a>
      </p>
    </section>
  );
}
