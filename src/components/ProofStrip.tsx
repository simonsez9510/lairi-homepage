import Link from "next/link";
import { researchTimeline } from "@/data/home";
import { summarizeResearch } from "@/lib/research-summary";
import p from "./page.module.css";

export const researchSummary = summarizeResearch(researchTimeline);

export function ProofStrip() {
  const { count, agencies, councils, period } = researchSummary;
  return (
    <div className={p.proof}>
      <div className={p.line}>
        <span>{period}</span>
        <Link className="textlink" href="/track">연구 실적 보기</Link>
      </div>
      <dl>
        <div><dt>의뢰받은 연구</dt><dd>{count}<small>건</small></dd></div>
        <div><dt>의뢰 기관</dt><dd>{agencies.length}<small>곳</small></dd></div>
        <div><dt>그중 지방의회</dt><dd>{councils}<small>곳</small></dd></div>
      </dl>
    </div>
  );
}
