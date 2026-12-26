import { latestNews } from "@/data/latest-news";
import p from "./page.module.css";

type NewsItem = { readonly title: string; readonly href: string; readonly date: string };

export function Newsroom({ items = latestNews, limit }: { items?: readonly NewsItem[]; limit?: number }) {
  return (
    <ul className={p.news}>
      {items.slice(0, limit).map(({ title, href, date }) => (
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
