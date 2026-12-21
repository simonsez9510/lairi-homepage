import { researchFields } from "@/data/home";
import p from "./page.module.css";
import { SectionHeader } from "./SectionHeader";

export function ResearchFields() {
  return (
    <section className="wrap" id="research" aria-labelledby="fields-title">
      <SectionHeader id="fields-title" title="연구 분야" copy="주민 생활부터 문화 공간까지 여섯 분야의 연구 주제를 소개합니다." />
      <div className={`${p.cols} ${p.ruled}`}>
        {researchFields.map((field) => (
          <article key={field.label} className={p.cell}>
            <h2>{field.label}</h2>
            <span className={p.label}>{field.title}</span>
            <p>{field.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
