import { latestNews } from "@/data/latest-news";
import p from "./page.module.css";

export function Newsroom({ limit }: { limit?: number }) {
  return (
    <ul className={p.news}>
      {latestNews.slice(0, limit).map(({ title, href, date }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            <time dateTime={date}>{date.replaceAll("-", ". ")}</time>
            <span>{title}<span className="sr-only"> (새 창)</span></span>
            <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
