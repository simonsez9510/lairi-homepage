"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { instituteNav, mainNav } from "@/data/home";
import s from "./Header.module.css";

export function HeaderMenus() {
  const path = usePathname();
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const subButton = useRef<HTMLButtonElement>(null);

  function close() {
    setMobile(false);
    setExpanded(false);
  }

  useEffect(() => {
    close();
    function outside(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [path]);

  function current(href: string) {
    if (path === href) return "page";
    if (href === "/education" && path.startsWith("/education/")) return "location";
    if (href === "/about" && instituteNav.some((item) => path === item.href || path.startsWith(item.href + "/"))) return "location";
    if (href === "/research" && path.startsWith("/research/")) return "location";
  }

  return (
    <nav
      className={`wrap ${s.bar}`}
      aria-label="주요 메뉴"
      ref={nav}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (expanded) {
          setExpanded(false);
          subButton.current?.focus();
        } else if (mobile) {
          close();
          menuButton.current?.focus();
        }
      }}
    >
      <Link href="/" className={s.home} aria-current={current("/")} aria-label="지방자치혁신연구원 홈" onClick={close}>
        <span className={s.logo}><b>지방자치</b>혁신연구원</span>
      </Link>
      <button ref={menuButton} type="button" className={s.toggle} aria-controls="site-menu"
        aria-expanded={mobile} onClick={() => { setExpanded(false); setMobile(!mobile); }}>
        {mobile ? "닫기" : "메뉴"}
      </button>
      <div className={s.main} id="site-menu" data-open={mobile}>
        {mainNav.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={current(href)} onClick={close}
            onFocus={() => setExpanded(false)}>{label}</Link>
        ))}
        <div className={s.sub}>
          <button ref={subButton} type="button" aria-label="연구원 하위 메뉴" aria-controls="institute-menu"
            aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 5l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
          <div className={s.dropdown} id="institute-menu" hidden={!expanded}>
            {instituteNav.slice(1).map(({ href, label }) => (
              <Link key={href} href={href} aria-current={current(href)} onClick={close}>{label}</Link>
            ))}
          </div>
        </div>
      </div>
      <Link className={`btn ${s.cta}`} href="/contact" aria-current={current("/contact")} onClick={close} onFocus={close}>
        상담 신청
      </Link>
    </nav>
  );
}
