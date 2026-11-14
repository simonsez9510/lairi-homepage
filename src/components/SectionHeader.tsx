import p from "./page.module.css";

type SectionHeaderProps = {
  title: string;
  copy: string;
  id?: string;
};

export function SectionHeader({ title, copy, id }: SectionHeaderProps) {
  return (
    <div className={p.head}>
      <h1 id={id}>{title}</h1>
      <p>{copy}</p>
    </div>
  );
}
