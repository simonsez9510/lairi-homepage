"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { submitInquiry } from "../../app/(site)/contact/actions";
import { checkInquiry, inquiryTypes, organizations, sizes, timings, type InquiryErrors } from "@/lib/inquiry";
import s from "./ContactForm.module.css";

type Options = {
  courses: { slug: string; title: string; formats: string[] }[];
  fields: string[];
};
type Notice = { ok: boolean; message: string };

function Choice({ name, label, options }: { name: string; label: string; options: string[] }) {
  return (
    <label>{label}
      <select name={name} defaultValue="">
        <option value="">미정</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function Terms({ rows }: { rows: [string, string][] }) {
  return <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function ContactForm(props: Options) {
  const query = useSearchParams();
  const [round, setRound] = useState(0);
  const type = inquiryTypes.find(({ id }) => id === query.get("type"))?.id ?? "research";
  const course = type === "education" ? props.courses.find(({ slug }) => slug === query.get("course"))?.slug : "";
  return <Inquiry key={`${type}-${course}-${round}`} {...props} initialType={type} initialCourse={course ?? ""}
    restarted={round > 0} onRestart={() => setRound(round + 1)} />;
}

function Inquiry({ courses, fields, initialType, initialCourse, restarted, onRestart }: Options & {
  initialType: string;
  initialCourse: string;
  restarted: boolean;
  onRestart: () => void;
}) {
  const [type, setType] = useState(initialType);
  const [slug, setSlug] = useState(initialCourse);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [notice, setNotice] = useState<Notice | null>(null);
  const [pending, setPending] = useState(false);
  const [focus, setFocus] = useState<{ name: string } | null>(restarted ? { name: "type" } : null);
  const sending = useRef(false);
  const requestId = useRef("");
  const formRef = useRef<HTMLFormElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);
  const course = courses.find((item) => item.slug === slug);

  useEffect(() => {
    if (notice) noticeRef.current?.focus();
  }, [notice]);

  useEffect(() => {
    if (focus && !pending) formRef.current?.querySelector<HTMLElement>(`[name="${focus.name}"]`)?.focus();
  }, [focus, pending]);

  function showErrors(invalid: InquiryErrors) {
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    setFocus(first ? { name: first } : null);
    return Boolean(first);
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const data = new FormData(event.currentTarget);
    setNotice(null);
    if (showErrors(checkInquiry((key) => String(data.get(key) ?? "")))) return;

    sending.current = true;
    setPending(true);
    try {
      requestId.current ||= crypto.randomUUID();
      data.set("id", requestId.current);
      const result = await submitInquiry(data);
      if (!result.errors || !showErrors(result.errors)) setNotice(result);
    } catch {
      setNotice({ ok: false, message: "접수 여부를 확인하지 못했습니다. 입력한 내용은 그대로 남아 있고, 같은 내용을 다시 보내도 한 번만 접수됩니다. 계속 안 되면 전화·메일로 연락해 주세요." });
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  function errorProps(key: keyof InquiryErrors) {
    return { "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? key + "-error" : undefined };
  }
  function errorText(key: keyof InquiryErrors) {
    return errors[key] && <span className={s.error} id={key + "-error"}>{errors[key]}</span>;
  }

  if (notice?.ok) {
    return (
      <div className={`${s.form} ${s.notice}`} role="status" tabIndex={-1} ref={noticeRef}>
        <h2>{notice.message}</h2>
        <p>남겨 주신 연락처로 회신하겠습니다.</p>
        <button type="button" className="btn" onClick={onRestart}>새 상담 신청</button>
      </div>
    );
  }

  return (
    <form className={s.form} method="post" noValidate onSubmit={send} ref={formRef} aria-busy={pending}
      onChange={(event) => {
        const name = (event.target as unknown as HTMLInputElement).name;
        if (name in errors) setErrors({ ...errors, [name]: undefined });
      }}>
      <fieldset disabled={pending}>
      <div className={s.trap} aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <fieldset>
        <legend>상담 유형</legend>
        {errorText("type")}
        <div className={s.types}>
          {inquiryTypes.map(({ id, label }) => (
            <label key={id}>
              <input type="radio" name="type" value={id} checked={type === id} onChange={() => setType(id)} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className={s.fields}>
        {type === "research" && <Choice name="field" label="연구 분야" options={fields} />}
        {type === "ai" && <Choice name="agency" label="기관 유형" options={organizations} />}
        {type === "education" && (
          <>
            <label>과정
              <select name="course" value={slug} onChange={(event) => setSlug(event.target.value)}>
                <option value="">미정</option>
                {courses.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
              </select>
            </label>
            {course && <Choice key={slug} name="program" label="진행 형식" options={course.formats} />}
          </>
        )}
        <Choice name="timing" label="희망 시기" options={timings} />
        {type === "education" && <Choice name="participants" label="인원" options={sizes} />}
      </div>
      <div className={s.fields}>
        <label>이름 (필수)
          <input name="name" required maxLength={100} autoComplete="name" {...errorProps("name")} />
          {errorText("name")}
        </label>
        <label>연락처 (필수)
          <input name="contact" required placeholder="전화번호 또는 이메일" maxLength={200} {...errorProps("contact")} />
          {errorText("contact")}
        </label>
        <label className={s.wide}>소속 (선택)
          <input name="org" maxLength={200} autoComplete="organization" {...errorProps("org")} />
          {errorText("org")}
        </label>
        <label className={s.wide}>문의 내용 (필수, 5자 이상)
          <textarea name="message" required minLength={5} maxLength={4500} rows={5} {...errorProps("message")} />
          {errorText("message")}
        </label>
      </div>
      <fieldset className={s.consent}>
        <legend>개인정보 동의</legend>
        <Terms rows={[
          ["목적", "상담 신청 확인과 회신"],
          ["항목", "이름, 연락처, 소속(선택), 상담 선택 항목과 문의 내용. 반복 신청을 막기 위한 접속 주소 변환값(10분 보관)"],
          ["보유 기간", "접수일부터 1년"],
        ]} />
        <label>
          <input type="checkbox" name="consentCollect" value="yes" required {...errorProps("consentCollect")} />
          <span>개인정보 수집·이용에 동의합니다. (필수){errorText("consentCollect")}</span>
        </label>
        <Terms rows={[
          ["이전받는 자", "① Supabase Pte. Ltd. (privacy@supabase.com) ② Upstash, Inc. (privacy@upstash.com)"],
          ["국가와 방법", "일본(도쿄). 신청할 때 암호화 통신으로 전송"],
          ["이전 항목", "① 이름, 연락처, 소속, 상담 선택 항목과 문의 내용 ② 접속 주소 변환값"],
          ["목적과 기간", "① 신청 내용 저장·보관, 접수일부터 1년 ② 반복 신청 제한, 10분"],
        ]} />
        <label>
          <input type="checkbox" name="consentTransfer" value="yes" required {...errorProps("consentTransfer")} />
          <span>개인정보 국외 이전에 동의합니다. (필수){errorText("consentTransfer")}</span>
        </label>
        <p>수집·이용과 국외 이전은 각각 거부할 수 있습니다. 거부하려면 해당 칸을 선택하지 않으면 되고 별도 절차는 없습니다. 거부하면 온라인 신청은 할 수 없지만 전화나 메일로 상담할 수 있습니다.</p>
      </fieldset>
      <button type="submit" className="btn" disabled={pending}>{pending ? "보내는 중" : "상담 신청"}</button>
      </fieldset>
      {notice && (
        <div className={s.notice} role="alert" tabIndex={-1} ref={noticeRef}><p>{notice.message}</p></div>
      )}
    </form>
  );
}
