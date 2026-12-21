"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import s from "./ContactForm.module.css";

const types = [
  { id: "research", label: "연구용역·자문" },
  { id: "education", label: "교육·강의" },
  { id: "ai", label: "AI 도입" },
];
const timings = ["1개월 이내", "1~3개월 이내", "3개월 이후"];
const sizes = ["1~4명", "5~20명", "21~50명", "51명 이상"];
const organizations = ["지방의회", "지방자치단체", "공공기관", "기업", "기타"];
const labels = {
  type: "상담 유형", course: "과정", program: "진행 형식", field: "연구 분야", agency: "기관 유형",
  timing: "희망 시기", participants: "인원", name: "이름", contact: "연락처", org: "소속", message: "문의 내용",
};
type Options = {
  courses: { slug: string; title: string; formats: string[] }[];
  fields: string[];
};
type Errors = Partial<Record<"name" | "contact" | "message", string>>;
type Row = [string, string];

function Choice({ name, options }: { name: keyof typeof labels; options: string[] }) {
  return (
    <label>{labels[name]}
      <select name={name} defaultValue="">
        <option value="">미정</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export function ContactForm(props: Options) {
  const query = useSearchParams();
  const type = types.find(({ id }) => id === query.get("type"))?.id ?? "research";
  const course = type === "education" ? props.courses.find(({ slug }) => slug === query.get("course"))?.slug : "";
  return <Inquiry key={`${type}-${course}`} {...props} initialType={type} initialCourse={course ?? ""} />;
}

function Inquiry({ courses, fields, initialType, initialCourse }: Options & { initialType: string; initialCourse: string }) {
  const [type, setType] = useState(initialType);
  const [slug, setSlug] = useState(initialCourse);
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState<Row[]>([]);
  const summaryRef = useRef<HTMLElement>(null);
  const course = courses.find((item) => item.slug === slug);

  useEffect(() => {
    if (summary.length > 0) summaryRef.current?.focus();
  }, [summary]);

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const invalid: Errors = {};
    if (!value("name")) invalid.name = "이름을 입력해 주세요.";
    const contact = value("contact");
    if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(contact) && !/^\+?\d{8,15}$/.test(contact.replace(/[\s()-]/g, ""))) {
      invalid.contact = "전화번호 또는 이메일 주소를 확인해 주세요.";
    }
    if (value("message").length < 5) invalid.message = "문의 내용을 5자 이상 입력해 주세요.";
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const rows: Row[] = [];
    for (const [key, label] of Object.entries(labels)) {
      if (!value(key)) continue;
      const display = key === "course" ? course?.title : key === "type" ? types.find((t) => t.id === type)?.label : value(key);
      if (display) rows.push([label, display]);
    }
    setSummary(rows);
  }

  function errorProps(key: keyof Errors) {
    return { "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? key + "-error" : undefined };
  }
  function errorText(key: keyof Errors) {
    return errors[key] && <span className={s.error} id={key + "-error"}>{errors[key]}</span>;
  }

  return (
    <form className={s.form} noValidate autoComplete="off" onSubmit={review}
      onChange={(event) => {
        setSummary([]);
        const name = event.target.getAttribute("name");
        if (name && name in errors) setErrors({ ...errors, [name]: undefined });
      }}>
      <fieldset>
        <legend>상담 유형</legend>
        <div className={s.types}>
          {types.map(({ id, label }) => (
            <label key={id}>
              <input type="radio" name="type" value={id} checked={type === id} onChange={() => setType(id)} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className={s.fields}>
        {type === "research" && <Choice name="field" options={fields} />}
        {type === "ai" && <Choice name="agency" options={organizations} />}
        {type === "education" && (
          <>
            <label>과정
              <select name="course" value={slug} onChange={(event) => setSlug(event.target.value)}>
                <option value="">미정</option>
                {courses.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
              </select>
            </label>
            <Choice key={slug} name="program" options={course?.formats ?? [...new Set(courses.flatMap((item) => item.formats))]} />
          </>
        )}
        <Choice name="timing" options={timings} />
        {type === "education" && <Choice name="participants" options={sizes} />}
      </div>
      <div className={s.fields}>
        <label>이름 (필수)
          <input name="name" required maxLength={100} {...errorProps("name")} />
          {errorText("name")}
        </label>
        <label>연락처 (필수)
          <input name="contact" required placeholder="전화번호 또는 이메일" maxLength={200} {...errorProps("contact")} />
          {errorText("contact")}
        </label>
        <label className={s.wide}>소속 (선택)<input name="org" maxLength={200} /></label>
        <label className={s.wide}>문의 내용 (필수, 5자 이상)
          <textarea name="message" required minLength={5} maxLength={4500} rows={5} {...errorProps("message")} />
          {errorText("message")}
        </label>
      </div>
      <button type="submit" className="btn">입력 내용 확인</button>
      <div>
        {summary.length > 0 && (
          <section className={s.summary} tabIndex={-1} ref={summaryRef}>
            <h2>입력 요약</h2>
            <p>아직 접수된 것은 아닙니다. 이 내용을 전화나 메일로 알려 주세요.</p>
            <dl>
              {summary.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </section>
        )}
      </div>
    </form>
  );
}
