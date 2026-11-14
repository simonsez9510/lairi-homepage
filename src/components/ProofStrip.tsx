import { proofItems } from "@/data/home";
import p from "./page.module.css";

export function ProofStrip() {
  return (
    <section className="wrap" aria-labelledby="proof-title">
      <h2 id="proof-title" className="sr-only">
        연구원의 위치
      </h2>
      <dl className={`${p.cols} ${p.cols4}`} style={{ marginBlockStart: "var(--space-12)" }}>
        {proofItems.map((item) => (
          <div key={item.label} className={p.cell}>
            <dt className={p.label}>{item.label}</dt>
            <dd style={{ margin: 0 }}>
              <strong style={{ display: "block", fontWeight: 600 }}>{item.title}</strong>
              <span className={p.label}>{item.copy}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
