import { aiSteps } from "@/data/home";
import p from "./page.module.css";
import { SectionHeader } from "./SectionHeader";

export function AiWorkflow() {
  return (
    <section className="wrap" id="ai" aria-labelledby="ai-title">
      <SectionHeader
        id="ai-title"
        title="지방의회 업무를 흐름 단위로 지원합니다."
        copy="초안 작성, 근거 검토, 예산 분석, 회의록 확인, 보고서 내보내기를 하나의 업무선으로 연결합니다."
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
      <p style={{ marginBlockStart: "var(--space-8)", color: "var(--color-ink-2)" }}>
        <b>jachiai.kr</b>, AI 지방의정시스템 운영 서비스
      </p>
    </section>
  );
}
