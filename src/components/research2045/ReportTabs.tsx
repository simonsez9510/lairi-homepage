"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import c from "./tabs.module.css";

export type ReportTab = { id: string; label: string; icon: string; panel: ReactNode };

export function ReportTabs({ tabs }: { tabs: ReportTab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ids = new Set(tabs.map((t) => t.id));
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!ids.has(id)) return;
      setActive(id);
      navRef.current?.scrollIntoView({ block: "start" });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs]);

  return (
    <div className={c.tabs}>
      <nav ref={navRef} className={c.menu} aria-label="연구 결과 목차">
        {tabs.map((t) => (
          <a key={t.id} href={`#${t.id}`} className={c.item} aria-current={t.id === active ? "true" : undefined}>
            <Icon name={t.icon} size={28} className={c.icon} />
            <span>{t.label}</span>
          </a>
        ))}
      </nav>
      {tabs.map((t) => (
        <div key={t.id} hidden={t.id !== active}>
          {t.panel}
        </div>
      ))}
    </div>
  );
}
