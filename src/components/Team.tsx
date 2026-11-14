import { teamMembers } from "@/data/home";
import p from "./page.module.css";
import { SectionHeader } from "./SectionHeader";

export function Team() {
  return (
    <section className="wrap" id="team" aria-labelledby="team-title">
      <SectionHeader id="team-title" title="전문성의 조합으로 정책 현장을 읽습니다." copy="정책 현장, 사회복지, 행정 경험, 데이터사이언스의 조합이 의뢰기관의 신뢰 판단 기준입니다." />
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
