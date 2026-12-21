export function NewWindow({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="textlink" target="_blank" rel="noopener noreferrer">
      <span>{children}<span aria-hidden="true"> ↗</span><span className="sr-only"> (새 창)</span></span>
    </a>
  );
}
