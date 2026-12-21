import { researchTimeline } from "@/data/home";
import p from "./page.module.css";
import { SectionHeader } from "./SectionHeader";

export function ResearchTimeline() {
  return (
    <section className="wrap" id="track" aria-labelledby="track-title">
      <SectionHeader id="track-title" title="연구 실적" copy="연도별 연구 과제와 의뢰 기관입니다. 연구원이 자체 제작한 기사 아카이브도 함께 표시했습니다." />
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
