import { Suspense } from "react";
import { Contact } from "@/components/Contact";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeader } from "@/components/SectionHeader";
import { courses } from "@/data/education";
import { fieldIndex } from "@/data/home";

export const metadata = {
  title: "상담 신청 - 지방자치혁신연구원",
  description: "연구용역·자문, 교육·강의, AI 도입에 관한 상담을 온라인, 전화, 메일로 신청할 수 있습니다.",
};

export default function ContactPage() {
  const options = courses.map(({ slug, title, programs, format }) => ({
    slug, title, formats: programs?.map(({ name }) => name) ?? [format],
  }));
  return (
    <div className="wrap page-stack">
      <SectionHeader title="상담 신청" copy="아래 양식으로 신청하시면 남겨 주신 연락처로 회신합니다. 전화나 메일로도 상담할 수 있습니다." />
      <Contact />
      <Suspense fallback={<p role="status">상담 항목을 준비하고 있습니다.</p>}>
        <ContactForm courses={options} fields={fieldIndex.map(({ title }) => title)} />
      </Suspense>
    </div>
  );
}
