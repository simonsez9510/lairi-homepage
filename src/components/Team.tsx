import { teamMembers } from "@/data/home";
import p from "./page.module.css";
import { SectionHeader } from "./SectionHeader";

export function Team() {
  return (
    <section className="wrap" id="team" aria-labelledby="team-title">
      <SectionHeader id="team-title" title="연구진" copy="원장과 연구위원의 담당 분야와 주요 경력입니다." />
      <div className={`${p.cols} ${p.cols4} ${p.ruled}`}>
        {teamMembers.map((member) => (
          <article key={member.name} className={p.cell}>
            <h2>{member.name}</h2>
            <span className={p.label}>{member.role}</span>
            <ul className={p.list}>
              {member.profile.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p style={{ fontWeight: 600, color: "var(--color-accent)" }}>{member.expertise}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
