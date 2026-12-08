import c from "./charts.module.css";

export const MEMBER = "#15803d";
export const VIRTUAL = "#1d4ed8";
const SCALE = 0.68;
const pctWidth = (share: number) => `${Math.min(100, Math.max(1, share)) * SCALE}%`;

type Bar = { label: string; value: number; display: string; muted?: boolean };

export function Bars({ rows, max, color, caption }: { rows: Bar[]; max: number; color: string; caption: string }) {
  return (
    <figure className={c.figure}>
      <ul className={c.bars} aria-label={caption}>
        {rows.map((r) => (
          <li key={r.label} className={c.barRow} title={`${r.label}: ${r.display}`}>
            <span className={c.barLabel}>{r.label}</span>
            <span className={c.barTrack}>
              <span className={c.bar} style={{ width: pctWidth((r.value / max) * 100), background: r.muted ? "#cbd5e1" : color }} />
              <span className={c.barValue}>{r.display}</span>
            </span>
          </li>
        ))}
      </ul>
      <figcaption className={c.caption}>{caption}</figcaption>
    </figure>
  );
}

export function Stat({ value, unit, caption }: { value: string; unit?: string; caption: string }) {
  return (
    <figure className={c.stat}>
      <p className={c.statValue}>
        {value}
        {unit ? <span className={c.statUnit}>{unit}</span> : null}
      </p>
      <figcaption className={c.caption}>{caption}</figcaption>
    </figure>
  );
}

export function DotStrip({ total, filled, caption }: { total: number; filled: number; caption: string }) {
  const r = 11;
  const gap = 8;
  const width = total * (r * 2 + gap);
  return (
    <figure className={c.figure}>
      <svg viewBox={`0 0 ${width} ${r * 2 + 4}`} role="img" aria-label={caption} className={c.svgStrip}>
        {Array.from({ length: total }, (_, i) => (
          <circle
            key={i}
            cx={r + i * (r * 2 + gap)}
            cy={r + 2}
            r={r}
            fill={i < filled ? VIRTUAL : "none"}
            stroke={VIRTUAL}
            strokeWidth={2}
          />
        ))}
      </svg>
      <figcaption className={c.caption}>{caption}</figcaption>
    </figure>
  );
}

type SlopeRow = { area: string; member: number; memberLabel: string; virtual: number };

export function Slope({ rows, caption }: { rows: SlopeRow[]; caption: string }) {
  const rowH = 40;
  const top = 44;
  const width = 430;
  const leftX = 145;
  const rightX = 285;
  const height = top + rows.length * rowH;
  const y = (rank: number) => top + (rank - 0.5) * rowH;
  const byVirtual = [...rows].sort((a, b) => a.virtual - b.virtual);
  return (
    <figure className={c.figure}>
      <div className={c.scroll}>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={caption} className={c.svgWide}>
        <text x={leftX} y={18} className={c.head} textAnchor="end" fill={MEMBER}>
          회원 패널
        </text>
        <text x={rightX} y={18} className={c.head} fill={VIRTUAL}>
          가상 국민
        </text>
        {rows.map((r, i) => {
          const y1 = y(i + 1);
          const y2 = y(r.virtual);
          const strong = Math.abs(r.member - r.virtual) >= 4;
          return (
            <g key={r.area}>
              <title>{`${r.area}: 회원 ${r.memberLabel}위, 가상 국민 ${r.virtual}위`}</title>
              <line x1={leftX + 8} y1={y1} x2={rightX - 8} y2={y2} stroke={strong ? "#0f172a" : "#cbd5e1"} strokeWidth={strong ? 3 : 2} />
              <circle cx={leftX + 8} cy={y1} r={6} fill={MEMBER} stroke="#f8fafc" strokeWidth={2} />
              <circle cx={rightX - 8} cy={y2} r={6} fill={VIRTUAL} stroke="#f8fafc" strokeWidth={2} />
              <text x={leftX - 6} y={y1} className={c.label} textAnchor="end" dominantBaseline="middle">
                {`${r.area}  ${r.memberLabel}`}
              </text>
            </g>
          );
        })}
        {byVirtual.map((r) => (
          <text key={r.area} x={rightX + 6} y={y(r.virtual)} className={c.label} dominantBaseline="middle">
            {`${r.virtual}  ${r.area}`}
          </text>
        ))}
      </svg>
      </div>
      <figcaption className={c.caption}>{caption}</figcaption>
    </figure>
  );
}

type VerdictRow = { task: string; share: number; display: string; verdict: string };

export function Verdicts({ rows, caption }: { rows: VerdictRow[]; caption: string }) {
  return (
    <figure className={`${c.figure} ${c.narrow}`}>
      <div className={c.barRow} aria-hidden="true">
        <span />
        <span className={c.barTrack}>
          <span className={c.tickLabel} style={{ left: `${60 * SCALE}%`, transform: "translateX(-100%)" }}>
            60%
          </span>
          <span className={c.tickLabel} style={{ left: `${70 * SCALE}%` }}>
            70%
          </span>
        </span>
      </div>
      <ul className={c.bars} aria-label={caption}>
        {rows.map((r) => (
          <li key={r.task} className={c.barRow} title={`${r.task}: 4~5점 ${r.display}, ${r.verdict}`}>
            <span className={c.barLabel}>{r.task}</span>
            <span className={c.barTrack}>
              <span className={c.threshold} style={{ left: `${60 * SCALE}%` }} />
              <span className={c.threshold} style={{ left: `${70 * SCALE}%` }} />
              <span className={c.bar} style={{ width: pctWidth(r.share), background: MEMBER, opacity: r.verdict === "수렴" ? 1 : 0.45 }} />
              <span className={c.barValue}>{`${r.display} · ${r.verdict}`}</span>
            </span>
          </li>
        ))}
      </ul>
      <figcaption className={c.caption}>{caption}</figcaption>
    </figure>
  );
}
