import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageActions } from "@/components/PageActions";
import { SectionHeader } from "@/components/SectionHeader";
import { courses, findCourse } from "@/data/education";
import p from "@/components/page.module.css";
import s from "../education.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map(({ slug }) => ({ slug }));
}

async function getCourse({ params }: Props) {
  const course = findCourse((await params).slug);
  if (!course) notFound();
  return course;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const course = await getCourse(props);
  return {
    title: `${course.title} - 지방자치혁신연구원`,
    description: `${course.audience} 대상. ${course.method}`,
  };
}

export default async function CoursePage(props: Props) {
  const course = await getCourse(props);
  return (
    <article className="wrap page-stack">
      <SectionHeader title={course.title} copy={course.lead} />
      <div className={p.ruled}>
        <section className={s.detail}><h2>대상</h2><p>{course.audience}</p></section>
        <section className={s.detail}><h2>결과물</h2><p>{course.outcome}</p></section>
        <section className={s.detail}>
          <h2>진행 형식</h2>
          <div>
            <p>{course.method}</p>
            {course.programs && (
              <ul className={p.list}>
                {course.programs.map(({ name, desc }) => <li key={name}><strong>{name}</strong>{desc}</li>)}
              </ul>
            )}
          </div>
        </section>
        <section className={s.detail}>
          <h2>교육 내용</h2>
          <ol>{course.curriculum.map((item) => <li key={item}>{item}</li>)}</ol>
        </section>
      </div>
      <PageActions href={`/contact?type=education&course=${course.slug}`} label="이 과정 상담 신청">
        <Link className="textlink" href="/education">전체 교육 과정</Link>
        <Link className="textlink" href="/education/decks">강의 자료실</Link>
      </PageActions>
    </article>
  );
}
