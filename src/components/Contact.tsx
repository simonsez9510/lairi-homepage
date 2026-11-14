import { contactDetails } from "@/data/home";
import p from "./page.module.css";

export function Contact() {
  return (
    <section className="wrap" id="contact" aria-labelledby="contact-title">
      <div className={p.band} style={{ marginBlockStart: 0 }}>
        <div>
          <h1 id="contact-title" style={{ fontSize: "var(--text-section)", lineHeight: 1.15 }}>
            연구 용역, 정책 자문, AI 의정시스템 도입을 논의해보세요.
          </h1>
          <p style={{ marginBlockStart: "var(--space-4)" }}>대한민국 지방자치 발전을 위한 정책 파트너로 함께하겠습니다.</p>
          <div className={p.bandAction}>
            <a className={`btn ${p.night}`} href="mailto:seongmuk.won@gmail.com">
              이메일 보내기
            </a>
          </div>
        </div>
        <dl>
          {contactDetails.map((detail) => (
            <div key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>{detail.href ? <a href={detail.href}>{detail.value}</a> : detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
