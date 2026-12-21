import Link from "next/link";
import { NewWindow } from "./NewWindow";
import { aiSteps, links } from "@/data/home";
import p from "./page.module.css";
import { SectionHeader } from "./SectionHeader";

export function AiWorkflow() {
  return (
    <section className="wrap" id="ai" aria-labelledby="ai-title">
      <SectionHeader
        id="ai-title"
        title="AI 의정지원"
        copy="자치아이는 지방의회의 조례안 작성, 예산 검토, 행정사무감사 준비를 돕습니다."
      />
      <ol className={`${p.cols} ${p.ruled}`} style={{ margin: 0, padding: 0, listStyle: "none" }}>
        {aiSteps.map((step) => (
          <li key={step.number} className={p.cell}>
            <span className={p.number}>{step.number}</span>
            <h2>{step.title}</h2>
            <p>{step.copy}</p>
          </li>
        ))}
      </ol>
      <div className={p.actions}>
        <Link className="btn" href="/contact?type=ai">AI 도입 상담 신청</Link>
        <NewWindow href={links.ai}>자치아이 바로가기</NewWindow>
      </div>
    </section>
  );
}
