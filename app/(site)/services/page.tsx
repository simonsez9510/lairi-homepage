import Link from "next/link";
import { PageActions } from "@/components/PageActions";
import { SectionHeader } from "@/components/SectionHeader";
import { consulting } from "@/data/education";
import { fieldIndex } from "@/data/home";
import p from "@/components/page.module.css";

export const metadata = {
  title: "연구용역·자문 - 지방자치혁신연구원",
  description: "연구 분야별 실적과 기관 AI 도입 자문, 정책 수용성 진단, 인터넷신문 창간 컨설팅을 안내합니다.",
};

export default function ServicesPage() {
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
              <span className={p.label}>{scope}</span>
              <ul className={p.list}>
                {projects.map(([name, year]) => (
                  <li className={p.line} key={name}><span>{name}</span><time>{year}</time></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section id="consulting" className={p.section}>
        <h2>기관 맞춤 자문</h2>
        <p>기관의 AI 도입, 정책 발표 전 진단, 인터넷신문 창간을 돕습니다.</p>
        <div className={p.cols}>
          {consulting.map(({ title, description, items, note, inquiry }) => (
            <article key={title} className={p.cell}>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className={p.list}>
                {items.map(({ name, desc }) => <li key={name}><strong>{name}</strong><br />{desc}</li>)}
              </ul>
              <p>{note}</p>
              <Link className="textlink" href={`/contact?type=${inquiry}`} aria-label={`${title} 상담 신청`}>상담 신청</Link>
            </article>
          ))}
        </div>
      </section>
      <PageActions href="/contact?type=research" label="연구용역·자문 상담 신청" />
    </div>
  );
}
