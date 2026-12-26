import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewWindow } from "@/components/NewWindow";
import { PageActions } from "@/components/PageActions";
import { findPost, instituteNews } from "@/data/institute-news";
import s from "../news.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return instituteNews.map(({ slug }) => ({ slug }));
}

async function getPost({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, body } = await getPost(props);
  return {
    title: `${title} - 지방자치혁신연구원`,
    description: body.find((block) => typeof block === "string"),
  };
}

export default async function NewsPostPage(props: Props) {
  const { title, category, date, body } = await getPost(props);
  return (
    <div className="wrap page-stack">
      <article className={s.article}>
        <Link className="textlink" href="/news">연구원 소식</Link>
        <h1>{title}</h1>
        <p className={s.meta}><span>{category}</span><time dateTime={date}>{date}</time></p>
        <div className={s.body}>
          {body.map((block, index) => typeof block === "string" ? <p key={index}>{block}</p> : (
            <ul key={index}>
              {block.items.map((item) => typeof item === "string"
                ? <li key={item}>{item}</li>
                : <li key={item.href}><NewWindow href={item.href}>{item.label}</NewWindow></li>)}
            </ul>
          ))}
        </div>
      </article>
      <PageActions />
    </div>
  );
}
