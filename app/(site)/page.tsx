import Link from "next/link";
import { Contact } from "@/components/Contact";
import { Newsroom } from "@/components/Newsroom";
import { Pillars } from "@/components/Pillars";
import { ProofStrip, researchSummary } from "@/components/ProofStrip";
import { audiences } from "@/data/education";
import { director, featuredResearch, recentItems, services, teamMembers } from "@/data/home";
import p from "@/components/page.module.css";
import s from "./home.module.css";

function Heading({ title, href, label }: { title: string; href?: string; label?: string }) {
  return (
    <div className={s.sectionHead}>
      <h2>{title}</h2>
      {href && <Link className="textlink" href={href}>{label}</Link>}
    </div>
  );
}

function Meta({ type, meta }: { type: string; meta: string }) {
  return (
    <div className={s.meta}>
      <span className={s.type}>{type}</span>
      {meta.split(" · ").map((part) => <span key={part}>{part}</span>)}
    </div>
  );
}

export default function HomePage() {
  const shots = [...services].sort((a, b) => Number(b.key === "news") - Number(a.key === "news"));
  return (
    <div className={s.page}>
      <section className={s.showcase}>
        <div className={`wrap ${s.showcaseGrid}`}>
          <div className={s.heroText}>
            <h1 className={s.heroTitle}>
              지방의회와 지자체에<br />
              정책 연구, 실무 교육,<br />
              AI 의정지원을 제공합니다.
            </h1>
            <ProofStrip />
            <div className={s.heroActions}>
              <Link className="btn" href="/contact">상담 신청</Link>
              <a className="textlink" href="#services">맡길 수 있는 일</a>
            </div>
          </div>
          <div className={s.shots}>
            {shots.map((svc, index) => (
              <a key={svc.key} className={`${s.shot} ${index === 0 ? s.shotMain : ""}`}
                href={svc.external} target="_blank" rel="noopener noreferrer">
                <span className={s.shotFrame}>
                  <img src={svc.image} alt="" />
                </span>
                <span className={s.shotCaption}>
                  <b>{svc.name}<span aria-hidden="true"> ↗</span></b>
                  <span>{svc.domain}</span>
                  <span className="sr-only"> (새 창)</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className={s.partners}>
          <h2>함께한 기관</h2>
          <ul>
            {researchSummary.agencies.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </section>

        <section className={s.section} id="services">
          <Heading title="맡길 수 있는 일" />
          <Pillars />
        </section>

        <section className={s.section} id="research">
          <Heading title="대표 연구" href="/track" label="연구 실적 전체 보기" />
          <div className={s.researchGrid}>
            <article className={s.lead}>
              <Meta type={featuredResearch.type} meta={featuredResearch.meta} />
              <h3 className={s.leadTitle}>{featuredResearch.title}</h3>
              <p className={s.summary}>{featuredResearch.summary}</p>
              <ul className={s.findings}>
                {featuredResearch.findings.map(({ label, text }) => (
                  <li key={label}><span>{label}</span>{text}</li>
                ))}
              </ul>
            </article>
            <div className={s.side}>
              {recentItems.filter((item) => item.type === "정책연구").map((item) => (
                <article key={item.title}>
                  <Meta type={item.type} meta={item.meta} />
                  <h3>{item.title}</h3>
                  <p>{item.copy.replace(" · ", " ")}</p>
                </article>
              ))}
              <Link className="textlink" href="/research/2045">광복 100년 예비 연구 결과 보기</Link>
            </div>
          </div>
        </section>

        <section className={s.section}>
          <Heading title="대상별 교육" href="/education" label="전체 과정 비교" />
          <div className={p.cols}>
            {audiences.map(({ id, label, summary }) => (
              <article key={id} className={p.cell}>
                <h3><Link className="textlink" href={`/education#${id}`}>{label}</Link></h3>
                <p>{summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={s.section}>
          <Heading title="지방자치혁신뉴스 최신 기사" href="/news" label="뉴스·자료 더 보기" />
          <Newsroom limit={3} />
        </section>

        <section className={s.section}>
          <Heading title="원장·연구진" href="/team" label="연구진 약력 보기" />
          <div className={s.directorGrid}>
            <img src={director.photo} alt={`${director.name} 원장`} width={112} height={112} />
            <div>
              <h3>{director.name} 원장</h3>
              <p>{director.bio}</p>
            </div>
            <ul className={p.list}>
              {teamMembers.slice(1).map((member) => (
                <li key={member.name}>{member.name} {member.role}<small>{member.expertise}</small></li>
              ))}
            </ul>
          </div>
        </section>
        <Contact showAction />
      </div>
    </div>
  );
}
