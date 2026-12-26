import Link from "next/link";
import { FeaturedResearch } from "@/components/FeaturedResearch";
import { Newsroom } from "@/components/Newsroom";
import { NewWindow } from "@/components/NewWindow";
import { PageActions } from "@/components/PageActions";
import { SectionHeader } from "@/components/SectionHeader";
import { links } from "@/data/home";
import { instituteNews } from "@/data/institute-news";
import p from "@/components/page.module.css";
import s from "./news.module.css";

export const metadata = {
  title: "뉴스·자료 - 지방자치혁신연구원",
  description: "연구원 소식과 지방자치혁신뉴스 최신 기사, 기사 아카이브, 연구 결과를 살펴봅니다.",
};

export default function NewsPage() {
  return (
    <div className="wrap page-stack">
      <SectionHeader title="뉴스·자료" copy="연구원 소식, 지방자치혁신뉴스의 최신 기사, 연구원이 공개한 자료입니다." />
      <section className={p.ruled}>
        <div className={p.line}>
          <h2>연구원 소식</h2>
        </div>
        <ul className={s.posts}>
          {instituteNews.map(({ slug, title, category, date }) => (
            <li key={slug}>
              <Link href={`/news/${slug}`}>
                <h3>{title}</h3>
                <p className={s.meta}><span>{category}</span><time dateTime={date}>{date}</time></p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className={p.ruled}>
        <div className={p.line}>
          <h2>지방자치혁신뉴스 최신 기사</h2>
          <div className={p.actions}>
            <NewWindow href={links.news}>지방자치혁신뉴스</NewWindow>
            <a className="textlink" href="/archive">기사 아카이브</a>
          </div>
        </div>
        <Newsroom />
      </section>
      <FeaturedResearch />
      <PageActions />
    </div>
  );
}
