import Link from "next/link";
import { contactDetails } from "@/data/home";
import p from "./page.module.css";

export function Contact({ showAction = false }: { showAction?: boolean }) {
  return (
    <section className={p.band} aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">{showAction ? "상담 신청" : "전화·메일 문의"}</h2>
        {showAction && (
          <div className={p.bandAction}>
            <Link className="btn" href="/contact">상담 신청하기</Link>
          </div>
        )}
      </div>
      <dl>
        {contactDetails.filter(({ label }) => ["담당", "전화", "이메일"].includes(label)).map((detail) => (
          <div key={detail.label}>
            <dt>{detail.label}</dt>
            <dd>{detail.href ? <a href={detail.href}>{detail.value}</a> : detail.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
