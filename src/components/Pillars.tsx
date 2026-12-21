import Link from "next/link";
import { mainNav } from "@/data/home";
import p from "./page.module.css";

export function Pillars() {
  return (
    <div className={p.cols}>
      {mainNav.filter((item) => item.copy).map(({ href, label, copy }) => (
        <article key={href} className={p.cell}>
          <h3><Link className="textlink" href={href}>{label}</Link></h3>
          <p>{copy}</p>
        </article>
      ))}
    </div>
  );
}
