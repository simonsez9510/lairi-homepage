import type { Metadata } from "next";
import { ResearchFields } from "@/components/ResearchFields";
import p from "@/components/page.module.css";

export const metadata: Metadata = {
  title: "연구 분야 - 지방자치혁신연구원",
  description: "생활정책, 자치제도, 지역경제, 재정과 데이터, 환경과 탄소, 문화와 공간 연구 분야입니다.",
};

export default function ResearchPage() {
  return (
    <div className="page-stack">
      <ResearchFields />
      <section className="wrap" aria-labelledby="featured-title">
        <div className={`${p.cols} ${p.cols2} ${p.ruled}`}>
          <article className={p.cell}>
            <span className={p.label}>연구 결과 · 2026. 12.</span>
            <h2 id="featured-title">광복100년(2045) 대한민국 비전과 과제 선정을 위한 예비 연구</h2>
            <p>회원 88명과 AI 가상 국민 1,000명에게 물은 2045년 대한민국의 과제. 델파이 조사와 AI 가상 국민 조사를 따로 돌려 비교했다.</p>
            <a className="textlink" href="/research/2045">
              연구 결과 보기
            </a>
          </article>
        </div>
      </section>
    </div>
  );
}
