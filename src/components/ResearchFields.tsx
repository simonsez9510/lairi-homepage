import { researchFields } from "@/data/home";
import p from "./page.module.css";
import { SectionHeader } from "./SectionHeader";

export function ResearchFields() {
  return (
    <section className="wrap" id="research" aria-labelledby="fields-title">
      <SectionHeader id="fields-title" title="6개 분야를 정책 매트릭스로 압축합니다." copy="의뢰기관이 자신의 문제를 빠르게 찾을 수 있도록 연구 분야를 분류합니다." />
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
