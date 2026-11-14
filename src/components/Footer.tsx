import { links } from "@/data/home";
import s from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`wrap ${s.grid}`}>
        <p className={s.mark}>
          <b>지방자치</b>혁신연구원
        </p>
        <address className={s.address}>서울특별시 마포구 어울마당로 130, 3층 3358호</address>
        <ul className={s.links}>
          <li>
            <a href={links.news} target="_blank" rel="noopener noreferrer">
              jachinews.kr
            </a>
          </li>
          <li>
            <a href="https://mook.jachiai.kr" target="_blank" rel="noopener noreferrer">
              mook.jachiai.kr
            </a>
          </li>
        </ul>
        <p className={s.copy}>© 2026 지방자치혁신연구원</p>
      </div>
    </footer>
  );
}
