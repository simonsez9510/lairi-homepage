import { researchTimeline } from "@/data/home";
import p from "./page.module.css";
import { SectionHeader } from "./SectionHeader";

export function ResearchTimeline() {
  return (
    <section className="wrap" id="track" aria-labelledby="track-title">
      <SectionHeader id="track-title" title="수행 과제로 검증된 정책 연구 역량." copy="연구 실적은 공공기관이 협력 여부를 판단하는 가장 강한 근거입니다." />
      <div className={`${p.cols} ${p.cols4} ${p.ruled}`}>
        {researchTimeline.map((yearGroup) => (
          <div key={yearGroup.year} className={p.cell}>
            <h2 className={p.year}>{yearGroup.year}</h2>
            <ul className={p.list}>
              {yearGroup.projects.map((project) => (
                <li key={project.title}>
                  {"href" in project ? (
                    <a className="textlink" href={project.href}>
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                  <small>{project.meta}</small>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
