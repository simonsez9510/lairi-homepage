import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { NewWindow } from "@/components/NewWindow";
import { audiences, courses } from "@/data/education";
import { director } from "@/data/home";
import p from "@/components/page.module.css";
import s from "./education.module.css";

export const metadata = {
  title: "교육·강의 - 지방자치혁신연구원",
  description: "지방의원과 정책지원관, 공무원, 기업 실무자를 위한 AI 교육 7종을 비교합니다.",
};

export default function EducationPage() {
  return (
    <div className="wrap page-stack">
      <SectionHeader title="교육·강의" copy="대상과 진행 형식을 비교하고 과정명을 선택하면 실습 내용과 결과물을 볼 수 있습니다." />
      <div className={`${p.line} ${p.ruled}`}>
        <h2>대상별 교육 과정</h2>
        <Link className="textlink" href="/education/decks">강의 자료실</Link>
      </div>
      <table className={s.table}>
        <caption className="sr-only">교육 과정별 대상과 진행 형식</caption>
        <thead><tr><th scope="col">과정</th><th scope="col">대상</th><th scope="col">진행 형식</th></tr></thead>
        {audiences.map(({ id, label }) => (
          <tbody key={id} id={id}>
            <tr><th className={s.group} scope="rowgroup" colSpan={3}>{label}</th></tr>
            {courses.filter((course) => course.group === id).map(({ slug, title, audience, format }) => (
              <tr key={slug}>
                <th scope="row"><Link className="textlink" href={`/education/${slug}`}>{title}</Link></th>
                <td>{audience}</td>
                <td>{format}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <div className={p.actions}>
        <Link className="btn" href="/contact?type=education">교육·강의 상담 신청</Link>
      </div>
      <section className={p.section}>
        <h2>교재 『지방의정 AI로 혁신하라』</h2>
        <div className={p.cell}>
          <p>원성묵 원장이 쓴 책입니다. 이 책을 바탕으로 조례 검토와 예산 질의 등을 실습하는 AI 의정교육을 설계했습니다.</p>
          <NewWindow href={`${director.site}/books/ai-council`}>교재 상세 보기</NewWindow>
        </div>
      </section>
    </div>
  );
}
