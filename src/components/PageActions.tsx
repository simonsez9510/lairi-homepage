import Link from "next/link";
import type { ReactNode } from "react";
import p from "./page.module.css";

export function PageActions({ href = "/contact", label = "상담 신청", children }: { href?: string; label?: string; children?: ReactNode }) {
  return (
    <div className={`${p.actions} ${p.pageActions}`}>
      <Link className="btn" href={href}>{label}</Link>
      {children}
    </div>
  );
}
