import Link from "next/link";
import { HomeStage } from "@/components/HomeStage";
import { Newsroom } from "@/components/Newsroom";
import { researchSummary } from "@/components/ProofStrip";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { audiences } from "@/data/education";
import { contactDetails, director, featuredResearch, mainNav, recentItems, services, teamMembers } from "@/data/home";
import st from "@/components/HomeStage.module.css";
import s from "./home.module.css";

const SLOGAN = ["지역의", "답은", "지역", "안에", "있다"];
const CARD_CROPS = [
  { backgroundPosition: "97% 2%", backgroundSize: "340%" },
  { backgroundPosition: "27% 84%", backgroundSize: "310%" },
  { backgroundPosition: "72% 86%", backgroundSize: "300%" },
];

const order = (value: number) => ({ "--d": value }) as React.CSSProperties;
const index = (value: number) => ({ "--i": value }) as React.CSSProperties;
const two = (value: number) => String(value).padStart(2, "0");

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function Stat({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        <span className="sr-only">{value}</span>
        <span className={st.num} style={{ "--n": value } as React.CSSProperties} aria-hidden="true" />
        <small>{unit}</small>
      </dd>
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
  const { count, agencies, councils, period } = researchSummary;
  const jobs = mainNav.filter((item) => item.copy);
  const news = services.find((svc) => svc.key === "news");
  const contacts = contactDetails.filter(({ label }) => ["담당", "전화", "이메일"].includes(label));

  return (
    <div className={s.page}>
      <RevealOnScroll />
      <HomeStage>
        <div className={`${st.beat} ${st.beat1}`} data-at="0">
          <div className={`wrap ${st.inner}`} data-fit>
            <div className={st.copy}>
              <h1 className={`${st.title} ${st.rise}`} style={order(0)}>
                <span>지방의회와 지자체에</span>
                <span>정책 연구, 실무 교육,</span>
                <span>AI 의정지원을 제공합니다.</span>
              </h1>
              <p className={`${st.lede} ${st.rise}`} style={order(2)}>
                조례 정비와 예산 분석, 의정 교육, 자치아이 활용까지 상담 한 번으로 시작합니다.
              </p>
              <div className={`${st.actions} ${st.rise}`} style={order(3)}>
                <Link className={st.primary} href="/contact">
                  상담 신청<span className={st.arrow}><Arrow /></span>
                </Link>
                <a className={st.ghost} href="#services">맡길 수 있는 일</a>
              </div>
            </div>
            <dl className={`${st.stats} ${st.rise}`} style={order(5)}>
              <Stat label="의뢰받은 연구" value={count} unit="건" />
              <Stat label="의뢰 기관" value={agencies.length} unit="곳" />
              <Stat label="그중 지방의회" value={councils} unit="곳" />
              <div className={st.statsNote}>
                <span>{period} 집계</span>
                <Link className={st.link} href="/track">연구 실적 보기<Arrow /></Link>
              </div>
            </dl>
          </div>
        </div>

        <div className={`${st.beat} ${st.beat2}`} data-at="0.36">
          <div className={`wrap ${st.inner}`} data-fit>
            <p className={st.slogan}>
              {SLOGAN.map((word, i) => (
                <span key={i} style={index(i)}>{word}{i < SLOGAN.length - 1 ? "\u00a0" : ""}</span>
              ))}
            </p>
            <p className={st.sloganSub}>{jobs[0].copy}</p>
          </div>
        </div>

        <div className={`${st.beat} ${st.beat3}`} data-at="0.8">
          <div className={`wrap ${st.inner}`} data-fit>
            <div className={st.panel}>
              <h2>함께한 기관</h2>
              <p>{period}에 연구를 의뢰한 기관 {agencies.length}곳입니다.</p>
              <ul className={st.agencies}>
                {agencies.map((name, i) => <li key={name} style={index(i)}>{name}</li>)}
              </ul>
              <Link className={st.link} href="/track">연구 실적 보기<Arrow /></Link>
            </div>
          </div>
        </div>
      </HomeStage>

      <div className={s.sheet}>
        <div className="wrap">
          <section className={s.block} id="services">
            <div className={s.head} data-reveal>
              <h2>맡길 수 있는 일</h2>
              <p>연구용역, 교육, AI 의정지원으로 나누어 안내합니다. 항목을 누르면 자세한 내용을 볼 수 있습니다.</p>
            </div>
            <ul className={s.cards}>
              {jobs.map(({ href, label, copy }, i) => (
                <li key={href} data-reveal style={order(i)}>
                  <Link className={s.card} href={href}>
                    <span className={s.cardBg} style={CARD_CROPS[i]} aria-hidden="true" />
                    <span className={s.cardTop}>
                      <span className={s.cardIndex}>{two(i + 1)}</span>
                      <span className={s.cardArrow}><Arrow /></span>
                    </span>
                    <span className={s.cardBody}>
                      <strong>{label}</strong>
                      <span>{copy}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className={`${s.block} ${s.research}`} id="research" data-reveal>
            <div className={s.researchHead}>
              <h2>대표 연구</h2>
              <Link className={st.link} href="/track">연구 실적 전체 보기<Arrow /></Link>
            </div>
            <div className={s.researchGrid}>
              <article className={s.lead}>
                <Meta type={featuredResearch.type} meta={featuredResearch.meta} />
                <h3>{featuredResearch.title}</h3>
                <p>{featuredResearch.summary}</p>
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
                <Link className={st.link} href="/research/2045">광복 100년 예비 연구 결과 보기<Arrow /></Link>
              </div>
            </div>
          </section>

          <section className={`${s.block} ${s.split}`}>
            <div className={s.splitHead} data-reveal>
              <h2>대상별 교육</h2>
              <p>{audiences.map(({ label }) => label).join(", ")}로 나누어 과정을 안내합니다.</p>
              <Link className="textlink" href="/education">전체 과정 비교</Link>
            </div>
            <ol className={s.rows}>
              {audiences.map(({ id, label, summary }, i) => (
                <li key={id} data-reveal style={order(i)}>
                  <Link className={s.row} href={`/education#${id}`}>
                    <span className={s.rowIndex}>{two(i + 1)}</span>
                    <strong>{label}</strong>
                    <span className={s.rowCopy}>{summary}</span>
                    <span className={s.rowArrow}><Arrow /></span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <section className={`${s.block} ${s.split}`}>
            <div className={s.splitHead} data-reveal>
              <h2>지방자치혁신뉴스 최신 기사</h2>
              {news && <p>{news.copy}</p>}
              <Link className="textlink" href="/news">뉴스·자료 더 보기</Link>
              {news && (
                <a className={s.screen} href={news.external} target="_blank" rel="noopener noreferrer">
                  <img src={news.image} alt="" loading="lazy" />
                  <span>
                    <b>{news.name}<span aria-hidden="true"> ↗</span></b>
                    {news.domain}
                    <span className="sr-only"> (새 창)</span>
                  </span>
                </a>
              )}
            </div>
            <div data-reveal>
              <Newsroom limit={5} />
            </div>
          </section>

          <section className={`${s.block} ${s.split}`}>
            <div className={s.splitHead} data-reveal>
              <h2>원장·연구진</h2>
              <Link className="textlink" href="/team">연구진 약력 보기</Link>
            </div>
            <div className={s.people} data-reveal>
              <div className={s.director}>
                <img src={director.photo} alt={`${director.name} 원장`} width={168} height={168} loading="lazy" />
                <div>
                  <h3>{director.name} 원장</h3>
                  <p>{director.bio}</p>
                </div>
              </div>
              <ul className={s.team}>
                {teamMembers.slice(1).map((member) => (
                  <li key={member.name}>
                    <strong>{member.name}</strong>
                    <span>{member.role}</span>
                    <small>{member.expertise}</small>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className={s.closing} aria-labelledby="contact-title" data-reveal>
            <img className={s.closingBg} src="/media/islets.jpg" alt="" loading="lazy" />
            <div className={s.closingCopy}>
              <h2 id="contact-title">상담 신청</h2>
              <p>용역, 교육, AI 의정지원 중 필요한 일을 골라 신청하거나 전화·메일로 문의하세요.</p>
              <Link className={st.primary} href="/contact">
                상담 신청하기<span className={st.arrow}><Arrow /></span>
              </Link>
            </div>
            <dl className={s.closingList}>
              {contacts.map((detail) => (
                <div key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.href ? <a href={detail.href}>{detail.value}</a> : detail.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
