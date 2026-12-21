import type { Metadata } from "next";
import { AiWorkflow } from "@/components/AiWorkflow";
import { NewWindow } from "@/components/NewWindow";
import { PageActions } from "@/components/PageActions";
import { links } from "@/data/home";

export const metadata: Metadata = {
  title: "AI 의정지원 - 지방자치혁신연구원",
  description: "조례 작성, 질의서 생성, 예결산 분석, 회의록 검색을 지원하는 AI 지방의정시스템입니다.",
};

export default function AiPage() {
  return (
    <div className="wrap page-stack">
      <AiWorkflow />
      <PageActions href="/contact?type=ai" label="AI 도입 상담 신청">
        <NewWindow href={links.ai}>자치아이 바로가기</NewWindow>
      </PageActions>
    </div>
  );
}
