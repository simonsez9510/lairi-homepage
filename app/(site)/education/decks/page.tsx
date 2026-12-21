import Link from "next/link";
import { PageActions } from "@/components/PageActions";
import { SectionHeader } from "@/components/SectionHeader";
import { NewWindow } from "@/components/NewWindow";
import { decks } from "@/data/education";
import { director } from "@/data/home";
import p from "@/components/page.module.css";

export const metadata = {
  title: "강의 자료실 - 지방자치혁신연구원",
  description: "AI 데이터 에이전트, AI 코딩, 기업AX 리더 특강의 슬라이드를 공개합니다.",
};

export default function DecksPage() {
  return (
    <div className="wrap page-stack">
      <SectionHeader title="강의 자료실" copy="강의 자료는 원성묵 원장 개인 사이트에서 새 창으로 열립니다. 좌우 방향키로 넘기고 O 키로 전체 슬라이드를 봅니다." />
      <div className={`${p.cols} ${p.ruled}`}>
        {decks.map(({ path, title, description, size }) => (
          <article key={path} className={p.cell}>
            <h2>{title}</h2>
            <span className={p.label}>{size}</span>
            <p>{description}</p>
            <NewWindow href={`${director.site}/decks/${path}/index.html`}>
              <span className="sr-only">{title} </span>슬라이드 열기
            </NewWindow>
          </article>
        ))}
      </div>
      <PageActions href="/contact?type=education" label="교육·강의 상담 신청">
        <Link className="textlink" href="/education">전체 교육 과정</Link>
      </PageActions>
    </div>
  );
}
