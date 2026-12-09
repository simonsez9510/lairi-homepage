import Link from "next/link";
import {
  director,
  featuredResearch,
  fieldIndex,
  recentItems,
  researchTimeline,
  services,
} from "@/data/home";
import s from "./home.module.css";

function isExternal(href: string) {
  return href.startsWith("http");
}

function Meta({ type, meta }: { type: string; meta: string }) {
  return (
    <div className={s.meta}>
      <span className={s.type}>{type}</span>
      {meta.split(" · ").map((part) => (
        <span key={part}>{part}</span>
      ))}
    </div>
  );
}

export default function HomePage() {
  const yearsDesc = [...researchTimeline].reverse();
  const [mainShot, ...sideShots] = ["news", "edu", "jachiai"].map((key) => services.find((item) => item.key === key)!);

  return (
    <div className={s.page}>
      <section className={s.showcase} aria-labelledby="hero-title">
        <div className={`wrap ${s.showcaseGrid}`}>
          <div className={s.heroText}>
            <h1 id="hero-title" className={s.heroTitle}>
              지방자치혁신연구원을
              <br />
              소개합니다
            </h1>
            <p className={s.heroCopy}>
              연구로 근거를 만들고, 직접 운영하는 서비스로 현장에 닿습니다. 정책연구, AI 의정시스템, 지방자치 전문 매체,
              공무원 교육을 한 연구원이 함께 합니다.
            </p>
            <div className={s.heroActions}>
              <a className="btn" href="#research">
                대표 연구 보기
              </a>
              <a className="textlink" href="#services">
                대표 서비스 3개
              </a>
            </div>
          </div>
          <div className={s.shots} aria-label="연구원이 운영하는 서비스 화면">
            {[mainShot, ...sideShots].map((svc, index) => (
              <a
                key={svc.key}
                className={`${s.shot} ${index === 0 ? s.shotMain : ""}`}
                href={svc.external}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={s.shotFrame}>
                  <img src={svc.image} alt={`${svc.name} 화면`} loading="eager" />
                </span>
                <span className={s.shotCaption}>
                  <b>{svc.name}</b>
                  <span>{svc.domain}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section} id="research" aria-labelledby="research-title">
        <div className="wrap">
          <div className={s.sectionHead}>
            <h2 id="research-title">대표 연구</h2>
            <Link className="textlink" href="/track">
              연구 전체 보기
            </Link>
          </div>
          <div className={s.researchGrid}>
            <div className={s.lead}>
              <Meta type={featuredResearch.type} meta={featuredResearch.meta} />
              <h3 className={s.leadTitle}>{featuredResearch.title}</h3>
              <p className={s.summary}>{featuredResearch.summary}</p>
              <ul className={s.findings}>
                {featuredResearch.findings.map((item) => (
                  <li key={item.label}>
                    <span>{item.label}</span>
                    {item.text}
                  </li>
                ))}
              </ul>
              <Link className="textlink" href={featuredResearch.href}>
                연구 내용 보기
              </Link>
            </div>
            <aside className={s.side} aria-labelledby="recent-title">
              <h3 id="recent-title" className={s.sideTitle}>
                최근 연구와 교육
              </h3>
              {recentItems.map((item) => {
                const body = (
                  <>
                    <Meta type={item.type} meta={item.meta} />
                    <h4>{item.title}</h4>
                    <p>{item.copy}</p>
                  </>
                );
                return (
                  <article key={item.title}>
                    {isExternal(item.href) ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {body}
                      </a>
                    ) : item.href === "/archive" ? (
                      <a href={item.href}>{body}</a>
                    ) : (
                      <Link href={item.href}>{body}</Link>
                    )}
                  </article>
                );
              })}
            </aside>
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="fields-title">
        <div className="wrap">
          <div className={s.sectionHead}>
            <h2 id="fields-title">연구 분야</h2>
            <Link className="textlink" href="/research">
              분야별 연구 보기
            </Link>
          </div>
          <div className={s.fields}>
            {fieldIndex.map((field) => (
              <div key={field.title} className={s.field}>
                <h3>{field.title}</h3>
                <p className={s.scope}>{field.scope}</p>
                <ul>
                  {field.projects.map(([name, year]) => (
                    <li key={name}>
                      {name}
                      <em>{year}</em>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section} id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className={s.sectionHead}>
            <h2 id="services-title">대표 서비스</h2>
            <p className={s.headNote}>연구원이 직접 만들고 운영합니다</p>
          </div>
          <div className={s.svcList}>
            {services.map((svc) => {
              const body = (
                <>
                  <Meta type={svc.type} meta={svc.domain} />
                  <h3>{svc.name}</h3>
                  <p>{svc.copy}</p>
                </>
              );
              return isExternal(svc.href) ? (
                <a key={svc.key} href={svc.href} target="_blank" rel="noopener noreferrer">
                  {body}
                </a>
              ) : (
                <Link key={svc.key} href={svc.href}>
                  {body}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className={s.brand} aria-labelledby="slogan-title">
        <div className={`wrap ${s.brandGrid}`}>
          <h2 id="slogan-title">지역의 답은 지역 안에 있다</h2>
          <p>지방의회와 지자체를 위한 정책연구, AI 의정지원, 데이터 기반 뉴스를 하나의 흐름으로 연결합니다.</p>
        </div>
      </section>

      <section className={s.director} aria-labelledby="director-name">
        <div className={`wrap ${s.directorGrid}`}>
          <img src={director.photo} alt={`${director.name} 원장`} width={112} height={112} />
          <div>
            <h2 id="director-name">{director.name}</h2>
            <p className={s.role}>원장</p>
            <p>{director.bio}</p>
          </div>
          <a className="textlink" href={director.site} target="_blank" rel="noopener noreferrer">
            원성묵 개인 사이트
          </a>
        </div>
      </section>

      <section className={s.section} aria-labelledby="track-title">
        <div className="wrap">
          <div className={s.sectionHead}>
            <h2 id="track-title">연구 실적</h2>
            <Link className="textlink" href="/track">
              전체 보기
            </Link>
          </div>
          <div className={s.years}>
            {yearsDesc.map((year) => (
              <div key={year.year} className={s.year}>
                <h3>{year.year}</h3>
                <ul>
                  {year.projects.map((project) => (
                    <li key={project.title}>
                      {project.title}
                      <em>{project.meta.split(" / ")[0]}</em>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
