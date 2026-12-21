import { findCourse } from "@/data/education";
import { fieldIndex } from "@/data/home";

export const inquiryTypes = [
  { id: "research", label: "연구용역·자문" },
  { id: "education", label: "교육·강의" },
  { id: "ai", label: "AI 도입" },
] as const;
export const timings = ["1개월 이내", "1~3개월 이내", "3개월 이후"];
export const sizes = ["1~4명", "5~20명", "21~50명", "51명 이상"];
export const organizations = ["지방의회", "지방자치단체", "공공기관", "기업", "기타"];
export const consents = ["consentCollect", "consentTransfer"] as const;

export type InquiryErrors = Partial<Record<"type" | "name" | "contact" | "org" | "message" | (typeof consents)[number], string>>;
export type InquiryRow = { name: string; contact: string; org: string | null; message: string };

type Read = (key: string) => string;

function line(value: string) {
  return value.replace(/[\s\u0000]+/g, " ").trim();
}

function text(value: string) {
  return value.replaceAll("\u0000", "").replaceAll("\r\n", "\n").trim();
}

export function checkInquiry(read: Read): InquiryErrors {
  const errors: InquiryErrors = {};
  if (!inquiryTypes.some(({ id }) => id === read("type"))) errors.type = "상담 유형을 선택해 주세요.";
  const name = line(read("name"));
  if (!name) errors.name = "이름을 입력해 주세요.";
  if (name.length > 100) errors.name = "이름을 100자 이내로 줄여 주세요.";
  const contact = line(read("contact"));
  const isMail = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(contact);
  if (contact.length > 200 || !isMail && !/^\+?\d{8,15}$/.test(contact.replace(/[\s()-]/g, ""))) {
    errors.contact = "전화번호 또는 이메일 주소를 확인해 주세요.";
  }
  if (line(read("org")).length > 200) errors.org = "소속을 200자 이내로 줄여 주세요.";
  const length = text(read("message")).length;
  if (length < 5) errors.message = "문의 내용을 5자 이상 입력해 주세요.";
  if (length > 4500) errors.message = "문의 내용을 4,500자 이내로 줄여 주세요.";
  for (const key of consents) {
    if (read(key) !== "yes") errors[key] = "동의해야 온라인으로 신청할 수 있습니다.";
  }
  return errors;
}

export function toInquiryRow(read: Read, now: Date): InquiryRow {
  const type = inquiryTypes.find(({ id }) => id === read("type")) ?? inquiryTypes[0];
  const pick = (key: string, options: string[]) => options.find((option) => option === read(key));
  const course = type.id === "education" ? findCourse(read("course")) : undefined;
  const formats = course?.programs?.map(({ name }) => name) ?? (course ? [course.format] : []);
  const details: [string, string | undefined][] = [
    ["연구 분야", type.id === "research" ? pick("field", fieldIndex.map(({ title }) => title)) : undefined],
    ["기관 유형", type.id === "ai" ? pick("agency", organizations) : undefined],
    ["과정", course?.title],
    ["진행 형식", pick("program", formats)],
    ["희망 시기", pick("timing", timings)],
    ["인원", type.id === "education" ? pick("participants", sizes) : undefined],
    ["개인정보 동의", `수집·이용, 국외 이전 (${now.toISOString()})`],
  ];
  return {
    name: line(read("name")),
    contact: line(read("contact")),
    org: line(read("org")) || null,
    message: [
      `[연구원 누리집] ${type.label} 상담 신청`,
      ...details.flatMap(([label, value]) => (value ? [`[${label}] ${value}`] : [])),
      "",
      text(read("message")),
    ].join("\n"),
  };
}
