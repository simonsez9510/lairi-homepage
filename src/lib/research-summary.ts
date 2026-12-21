type Timeline = { year: string; projects: { meta: string; href?: string }[] }[];

export function summarizeResearch(timeline: Timeline) {
  const agencies = new Set<string>();
  const years = new Set<string>();
  let count = 0;
  for (const { year, projects } of timeline) {
    for (const project of projects) {
      if (project.href === "/archive") continue;
      agencies.add(project.meta.split(" / ")[0].trim());
      years.add(year);
      count++;
    }
  }
  const names = [...agencies];
  const yearsSorted = [...years].sort();
  const first = yearsSorted[0];
  const last = yearsSorted.at(-1);
  const period = first === last ? first : `${first}~${last}`;
  return {
    count,
    agencies: names,
    councils: names.filter((name) => name.endsWith("의회")).length,
    period: period ? `${period}년` : "",
  };
}
