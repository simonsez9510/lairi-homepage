import Link from "next/link";
import { Newsroom } from "@/components/Newsroom";
import { NewWindow } from "@/components/NewWindow";
import { SectionHeader } from "@/components/SectionHeader";
import { links } from "@/data/home";
import p from "@/components/page.module.css";

export const metadata = {
  title: "뉴스·자료 - 지방자치혁신연구원",
  description: "지방자치혁신뉴스 최신 기사와 기사 아카이브, 연구 결과를 살펴봅니다.",
};

export default function NewsPage() {
  return (
    <div className="wrap page-stack">
      <SectionHeader title="뉴스·자료" copy="지방자치혁신뉴스의 최신 기사와 연구원이 공개한 자료입니다." />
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
      <section className={p.section}>
        <h2>연구 결과</h2>
        <Link className="textlink" href="/research/2045">광복100년(2045) 대한민국 비전과 과제 선정을 위한 예비 연구</Link>
      </section>
    </div>
  );
}
