import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { KeyLink } from '@/components/key-link';
import { cells, Heading, More, Rule } from '@/components/paper';
import { cn } from '@/lib/cn';
import { wishIssuesUrl } from '@/lib/shared';
import { site } from '@/lib/site-text';
import { type Height, wishlist as t, type Wish, type WishStatus } from '@/lib/wishlist-text';

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  openGraph: { title: t.title, description: t.description },
};

/** A new issue on GitHub, its title filled in. */
function issue(title: string) {
  return `${wishIssuesUrl}?title=${encodeURIComponent(title)}`;
}

/** Text with `code` in backquotes. */
function Text({ children }: { children: string }) {
  return children.split('`').map((part, i) =>
    i % 2 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: the parts of one fixed string
      <code key={i} className="bg-fd-muted px-1 text-[0.95em]">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

const dot: Record<WishStatus, string> = {
  granted: 'bg-emerald-500',
  partly: 'bg-amber-500',
  open: 'border border-fd-primary',
};

function Status({ status }: { status: WishStatus }) {
  return (
    <span className="inline-flex items-center gap-2 border bg-fd-background px-2 py-0.5 font-mono text-[11px] text-fd-muted-foreground">
      <span className={cn('size-1.5 rotate-45', dot[status])} />
      {t.status[status]}
    </span>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <div className="font-mono text-[11px] uppercase tracking-wider text-fd-muted-foreground">{children}</div>;
}

function WishCard({ wish, n }: { wish: Wish; n: number }) {
  return (
    <article id={`wish-${n}`} className="flex scroll-mt-16 flex-col bg-fd-background px-6 py-8 md:px-8">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs text-fd-primary">#{String(n).padStart(2, '0')}</span>
        <Status status={wish.status} />
      </div>
      <h3 className="mt-3 text-xl leading-snug">{wish.title}</h3>
      <div className="mt-5">
        <Label>{t.onWindows}</Label>
        <p className="mt-1.5 font-mono text-[13px] leading-6 text-fd-muted-foreground">
          <Text>{wish.windows}</Text>
        </p>
      </div>
      <div className="mt-4">
        <Label>{t.onFainux}</Label>
        <p className="mt-1.5 font-mono text-[13px] leading-6">
          <Text>{wish.fainux}</Text>
        </p>
      </div>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
        <div>
          <Label>{t.startIn}</Label>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {wish.where.map((w) => (
              <li key={w} className="bg-fd-muted px-1.5 py-0.5 font-mono text-[11px]">
                {w}
              </li>
            ))}
          </ul>
        </div>
        {wish.status !== 'granted' && <More href={issue(`Wish: ${wish.title}`)}>{t.claim}</More>}
      </div>
    </article>
  );
}

/** What fills the empty cell beside an odd last card, on screens wide enough for two columns. */
function Spare({ title, body, link, href }: { title: string; body: string; link: string; href: string }) {
  return (
    <div className="hidden flex-col items-start justify-center bg-fd-background px-6 py-8 md:flex md:px-8">
      <span className="font-mono text-xs text-fd-muted-foreground">#??</span>
      <h3 className="mt-3 text-xl leading-snug text-fd-muted-foreground italic">{title}</h3>
      <p className="mt-3 max-w-sm font-mono text-[13px] leading-6 text-fd-muted-foreground">{body}</p>
      <div className="mt-6">
        <More href={href}>{link}</More>
      </div>
    </div>
  );
}

export default function WishlistPage() {
  // Numbered in the order they are written, granted ones first.
  const wishes = t.wishes.map((wish, i) => ({ wish, n: i + 1 }));
  const granted = wishes.filter(({ wish }) => wish.status !== 'open');
  const open = (h: Height) => wishes.filter(({ wish }) => wish.status === 'open' && wish.height === h);
  const count = (s: WishStatus) => t.wishes.filter((w) => w.status === s).length;

  return (
    <main className="paper-grid flex flex-1 flex-col">
      {/* Hero */}
      <section className="frame bg-transparent">
        <div className="flex flex-col items-center px-6 pt-16 pb-14 text-center md:pt-24">
          <p className="inline-flex items-center gap-2 border bg-fd-background px-3 py-1 font-mono text-xs text-fd-muted-foreground">
            <span className="size-1.5 rotate-45 bg-emerald-500" />
            {t.badge}
          </p>
          <div className="mt-10 flex w-full items-center gap-6">
            <span className="hidden h-px flex-1 bg-fd-border md:block" />
            <h1 className="max-w-4xl text-[2.5rem] font-light italic leading-[1.1] tracking-[-0.02em] md:text-[3.75rem]">
              {t.heroTitle[0]}
              <br />
              {t.heroTitle[1]}
            </h1>
            <span className="hidden h-px flex-1 bg-fd-border md:block" />
          </div>
          <p className="mt-8 max-w-2xl font-mono text-sm leading-7 text-fd-muted-foreground md:text-[15px]">
            {t.heroBody}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <KeyLink href="#up-for-grabs" label={t.status.open} shortcut="U" primary />
            <KeyLink href="#take-part" label={t.howTo} shortcut="H" />
            <KeyLink href={issue('Wish: ')} label={t.suggest} shortcut="N" />
          </div>
        </div>
      </section>

      <Rule />

      {/* Counts */}
      <section className="frame">
        <div className="grid grid-cols-3 gap-px bg-fd-border">
          {(['granted', 'partly', 'open'] as const).map((s) => (
            <div key={s} className="bg-fd-background px-6 py-8 md:px-8">
              <div className="font-serif text-4xl font-light tabular-nums">{count(s)}</div>
              <p className="mt-2 flex items-center gap-2 font-mono text-[13px] text-fd-muted-foreground">
                <span className={cn('size-1.5 rotate-45', dot[s])} />
                {t.counts[s]}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Rule />

      {/* Granted */}
      <section id="granted" className="frame scroll-mt-16">
        <Heading title={t.grantedTitle} body={t.grantedBody} />
        <div className={`${cells} md:grid-cols-2`}>
          {granted.map(({ wish, n }) => (
            <WishCard key={n} wish={wish} n={n} />
          ))}
          {granted.length % 2 === 1 && <Spare {...t.spareGranted} href="#up-for-grabs" />}
        </div>
      </section>

      {/* Up for grabs, lowest fruit first */}
      <div id="up-for-grabs" className="scroll-mt-16" />
      {(['low', 'mid', 'top'] as const).map((h) => (
        <div key={h}>
          <Rule />
          <section id={h} className="frame scroll-mt-16">
            <Heading title={t.heights[h].title} body={t.heights[h].body} />
            <div className={`${cells} md:grid-cols-2`}>
              {open(h).map(({ wish, n }) => (
                <WishCard key={n} wish={wish} n={n} />
              ))}
              {open(h).length % 2 === 1 && <Spare {...t.spareOpen} href={issue('Wish: ')} />}
            </div>
          </section>
        </div>
      ))}

      <Rule />

      {/* How to take part */}
      <section id="take-part" className="frame scroll-mt-16">
        <Heading title={t.howTo} />
        <div className={`${cells} md:grid-cols-2 lg:grid-cols-4`}>
          {t.steps.map((s, i) => (
            <div key={s.title} className="bg-fd-background px-6 py-8 md:px-8">
              <div className="font-mono text-xs text-fd-primary">0{i + 1}</div>
              <h3 className="mt-3 text-lg leading-snug">{s.title}</h3>
              <p className="mt-3 font-mono text-[13px] leading-6 text-fd-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Rule />

      {/* Call to action */}
      <section className="frame bg-fd-muted">
        <div className="flex flex-col items-center px-6 py-20 text-center">
          <h2 className="text-[2rem] leading-tight tracking-tight md:text-[2.5rem]">{t.ctaTitle}</h2>
          <p className="mt-4 max-w-xl font-mono text-sm leading-7 text-fd-muted-foreground">{t.ctaBody}</p>
          <KeyLink href={issue('Wish: ')} label={t.suggest} shortcut="W" primary className="mt-8" />
        </div>
      </section>

      <Rule />

      <footer className="frame">
        <div className="px-6 py-8 font-mono text-xs leading-6 text-fd-muted-foreground md:px-10">{site.footer}</div>
      </footer>
    </main>
  );
}
