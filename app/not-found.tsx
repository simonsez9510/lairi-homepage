import Link from "next/link";
import p from "@/components/page.module.css";
import { SectionHeader } from "@/components/SectionHeader";

export default function NotFound() {
  return (
    <main className="wrap page-stack">
      <SectionHeader title="페이지를 찾을 수 없습니다" copy="주소를 확인하거나 아래에서 원하는 화면을 선택해 주세요." />
      <nav className={`${p.actions} ${p.ruled}`} aria-label="다른 화면으로 이동">
        <Link className="textlink" href="/">연구원 홈</Link>
        <Link className="textlink" href="/education">교육·강의</Link>
        <Link className="textlink" href="/news">뉴스·자료</Link>
      </nav>
    </main>
  );
}
