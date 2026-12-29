import Link from 'next/link';
import type { ReactNode } from 'react';

// The pieces the home page and the wishlist are laid out with: a ruled column on graph paper.

/** A rule across the page, with a diamond where it crosses each edge of the column. */
export function Rule() {
  return (
    <div className="border-t">
      <div className="rail max-md:hidden">
        <span className="rivet" style={{ left: -3 }} />
        <span className="rivet" style={{ right: -3 }} />
      </div>
    </div>
  );
}

/** A section's heading, with an optional line under it and a link to the right. */
export function Heading({ title, body, link }: { title: string; body?: string; link?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 px-6 pt-14 pb-10 md:px-10">
      <div>
        <h2 className="text-[1.75rem] leading-tight tracking-tight md:text-[2rem]">{title}</h2>
        {body && <p className="mt-3 max-w-2xl font-mono text-sm leading-6 text-fd-muted-foreground">{body}</p>}
      </div>
      {link}
    </div>
  );
}

/** A text link with a chevron, to another page or another site. */
export function More({ href, children }: { href: string; children: ReactNode }) {
  const cls = 'font-mono text-sm text-fd-primary underline-offset-4 hover:underline';
  return href.startsWith('http') ? (
    <a href={href} className={cls}>
      {children} ›
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children} ›
    </Link>
  );
}

/** Cells divided by one-pixel rules: the gaps between them show the border color. */
export const cells = 'grid gap-px border-t bg-fd-border';
