import Link from "next/link";
import p from "./page.module.css";

export function FeaturedResearch() {
  return (
    <section className={p.section}>
      <h2>연구 결과</h2>
      <article className={p.cell}>
        <h3>광복100년(2045) 대한민국 비전과 과제 선정을 위한 예비 연구</h3>
        <span className={p.label}>2026. 12.</span>
        <p>회원 88명과 AI 가상 국민 1,000명에게 2045년 대한민국의 과제를 물었습니다. 델파이 조사와 AI 가상 국민 조사를 따로 진행해 비교했습니다.</p>
        <Link className="textlink" href="/research/2045">연구 결과 보기</Link>
      </article>
    </section>
  );
}
