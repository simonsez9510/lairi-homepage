import { pillars } from "@/data/home";
import p from "./page.module.css";
import { SectionHeader } from "./SectionHeader";

export function Pillars() {
  return (
    <section className="wrap" id="about" aria-labelledby="about-title">
      <SectionHeader
        id="about-title"
        title="연구, 의정 AI, 뉴스 인사이트를 하나의 체계로."
        copy="정책연구, AI 의정시스템, 지방자치혁신뉴스. 공공 의사결정자가 신뢰할 수 있는 세 개의 축으로 연구원의 역할을 정리합니다."
      />
      <div className={`${p.cols} ${p.ruled}`}>
        {pillars.map((pillar) => (
          <article key={pillar.number} className={p.cell}>
            <span className={p.number}>{pillar.number}</span>
            <h2>{pillar.title}</h2>
            <p>{pillar.copy}</p>
            <ul className={p.list}>
              {pillar.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
