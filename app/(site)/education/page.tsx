import Link from "next/link";
import { PageActions } from "@/components/PageActions";
import { SectionHeader } from "@/components/SectionHeader";
import { NewWindow } from "@/components/NewWindow";
import { audiences, courses } from "@/data/education";
import { director } from "@/data/home";
import p from "@/components/page.module.css";
import s from "./education.module.css";

export const metadata = {
  title: "교육·강의 - 지방자치혁신연구원",
  description: "지방의원과 정책지원관, 공무원, 기업 실무자를 위한 AI 교육 4종을 비교합니다.",
};

export default function EducationPage() {
  return (
    <div className="wrap page-stack">
      <SectionHeader title="교육·강의" copy="지방의회와 지방자치단체, 기업의 실제 업무 자료로 실습합니다. 대상과 시간을 보고 과정을 고르시면 됩니다." />
      <div className={`${p.line} ${p.ruled}`}>
        <h2>교육 과정</h2>
        <Link className="textlink" href="/education/decks">강의 자료실</Link>
      </div>
      {audiences.map(({ id, label }) => (
        <section key={id} id={id} className={s.group} aria-labelledby={`${id}-title`}>
          <h3 id={`${id}-title`}>{label}</h3>
          <ul className={s.cards} role="list">
            {courses.filter((course) => course.group === id).map(({ slug, title, lead, audience, format }) => (
              <li key={slug} className={s.card}>
                <h4><Link href={`/education/${slug}`}>{title}</Link></h4>
                <p>{lead}</p>
                <dl>
                  <div><dt>대상</dt><dd>{audience}</dd></div>
                  <div><dt>진행 형식</dt><dd>{format}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className={p.section}>
        <h2>교재 『지방의정 AI로 혁신하라』</h2>
        <div className={p.cell}>
          <p>원성묵 원장이 쓴 책입니다. 이 책을 바탕으로 예산, 행정사무감사, 조례, 민원 업무를 실습하는 지방의회 AI 의정활동 과정을 설계했습니다.</p>
          <NewWindow href={`${director.site}/books/ai-council`}>교재 상세 보기</NewWindow>
        </div>
      </section>
      <PageActions href="/contact?type=education" label="교육·강의 상담 신청" />
    </div>
  );
}
