import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { consulting, findCourse } from "@/data/education";
import { fieldIndex } from "@/data/home";
import p from "@/components/page.module.css";

export const metadata = {
  title: "연구용역·자문 - 지방자치혁신연구원",
  description: "연구 분야별 실적과 기관 맞춤 자문, FCIA APEX 정책 수용성 진단을 안내합니다.",
};

export default function ServicesPage() {
  const diagnosis = findCourse("fcia-apex")!;
  return (
    <div className="wrap page-stack">
      <SectionHeader title="연구용역·자문" copy="지방의회와 지자체가 맡긴 연구를 분야별로 살펴보고, 필요한 조사나 자문을 문의할 수 있습니다." />
      <section className={p.ruled}>
        <div className={p.line}>
          <h2>연구 분야와 실적</h2>
          <div className={p.actions}>
            <Link className="textlink" href="/research">연구 분야</Link>
            <Link className="textlink" href="/track">연구 실적</Link>
          </div>
        </div>
        <div className={p.cols}>
          {fieldIndex.map(({ title, scope, projects }) => (
            <article className={p.cell} key={title}>
              <h3>{title}</h3>
              <p>{scope}</p>
              <ul className={p.list}>
                {projects.map(([name, year]) => (
                  <li className={p.line} key={name}><span>{name}</span><time>{year}</time></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className={p.section}>
        <h2>기관 맞춤 자문</h2>
        <div className={`${p.cols} ${p.cols2}`}>
          {consulting.map(({ title, description }) => (
            <article key={title} className={p.cell}><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>
      <section className={p.section}>
        <h2>{diagnosis.title}</h2>
        <div className={`${p.cols} ${p.cols2}`}>
          <div className={p.cell}>
            <p>{diagnosis.method}</p>
            <p>이해관계자 8개 집단과 메시지 4종을 조합해 예상 지지와 반발을 분석합니다.</p>
          </div>
          <div className={p.cell}>
            <Link className="textlink" href="/fcia-apex">FCIA APEX 소개</Link>
            <Link className="textlink" href="/education/fcia-apex">정책 수용성 진단 과정</Link>
          </div>
        </div>
      </section>
      <div className={p.actions}>
        <Link className="btn" href="/contact?type=research">연구용역·자문 상담 신청</Link>
      </div>
    </div>
  );
}
