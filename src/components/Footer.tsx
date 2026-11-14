import s from "./Footer.module.css";

const SERVICE_LINKS = [
  { name: "자치아이", note: "AI 의정시스템", href: "https://jachiai.kr", host: "jachiai.kr" },
  { name: "AI 민원 에이전트", note: "민원 조례 판정", href: "https://minwon.jachiai.kr", host: "minwon.jachiai.kr" },
  { name: "웹툰연수원", note: "공무원 상시학습", href: "https://edu.jachinews.kr", host: "edu.jachinews.kr" },
  { name: "지방자치혁신뉴스", note: "지방자치 전문 매체", href: "https://www.jachinews.kr", host: "jachinews.kr" },
  { name: "전국 조례 상황판", note: "지방의회 조례안 현황", href: "https://jorye-board.vercel.app", host: "jorye-board.vercel.app" },
  { name: "법은 바뀌었는데, 조례는 그대로", note: "조례 정합성 지도", href: "https://seoul-dead-cite.vercel.app", host: "seoul-dead-cite.vercel.app" },
  { name: "원성묵 개인 사이트", note: "원장", href: "https://mook.jachiai.kr", host: "mook.jachiai.kr" },
] as const;

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`wrap ${s.grid}`}>
        <div className={s.about}>
          <p className={s.mark}>
            <b>지방자치</b>혁신연구원
          </p>
          <address className={s.address}>서울특별시 마포구 어울마당로 130, 3층 3358호</address>
          <p className={s.copy}>© 2026 지방자치혁신연구원</p>
        </div>
        <nav className={s.services} aria-labelledby="footer-services-title">
          <h2 id="footer-services-title">연구원 서비스</h2>
          <ul>
            {SERVICE_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <b>{link.name}</b>
                  <span>{link.host}</span>
                  <span className="sr-only"> (새 창)</span>
                </a>
                <small>{link.note}</small>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
