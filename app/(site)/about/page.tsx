import Link from "next/link";
import { Pillars } from "@/components/Pillars";
import { PageActions } from "@/components/PageActions";
import { SectionHeader } from "@/components/SectionHeader";
import { instituteNav, links } from "@/data/home";
import p from "@/components/page.module.css";

export const metadata = {
  title: "연구원 소개 - 지방자치혁신연구원",
  description: "지방자치혁신연구원의 업무와 연구 실적, 연구 분야, 연구진을 소개합니다.",
};

export default function AboutPage() {
  return (
    <div className="wrap page-stack">
      <SectionHeader title="지방자치혁신연구원" copy="지방의회와 지자체의 정책을 연구하고 실무 교육을 합니다. 자치아이와 웹툰연수원을 운영하고 지방자치혁신뉴스를 발행합니다." />
      <section className={p.ruled}>
        <div className={p.line}>
          <h2>연구원이 하는 일</h2>
          <nav className={p.actions} aria-label="연구원 안내">
            {instituteNav.slice(1).map(({ label, href }) => <Link className="textlink" key={href} href={href}>{label}</Link>)}
          </nav>
        </div>
        <Pillars />
      </section>
      <PageActions>
        <a className="textlink" href={links.introPdf}>연구원 소개서 PDF</a>
      </PageActions>
    </div>
  );
}
