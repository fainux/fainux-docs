import Link from 'next/link';
import type { ReactNode } from 'react';
import { KeyLink } from '@/components/key-link';
import { Logo } from '@/components/logo';
import { basePath, projectUrl } from '@/lib/shared';
import { site as t } from '@/lib/site-text';

function shot(name: string) {
  return `${basePath}/screenshots/${name}`;
}

/** A rule across the page, with a diamond where it crosses each edge of the column. */
function Rule() {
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
function Heading({ title, body, link }: { title: string; body?: string; link?: ReactNode }) {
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

function More({ href, children }: { href: string; children: ReactNode }) {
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
const cells = 'grid gap-px border-t bg-fd-border';

export default function HomePage() {
  const docs = '/docs';

  return (
    <main className="paper-grid flex flex-1 flex-col">
      {/* Hero */}
      <section className="frame bg-transparent">
        <div className="flex flex-col items-center px-6 pt-16 pb-14 text-center md:pt-24">
          <p className="inline-flex items-center gap-2 border bg-fd-background px-3 py-1 font-mono text-xs text-fd-muted-foreground">
            <span className="size-1.5 rotate-45 bg-amber-500" />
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
            <KeyLink href={`${docs}/getting-started`} label={t.getStarted} shortcut="G" primary />
            <KeyLink href={`${docs}/programs`} label={t.whatRuns} shortcut="W" />
            <KeyLink href={projectUrl} label={t.source} shortcut="S" />
          </div>
        </div>
      </section>

      <Rule />

      {/* The desktop, in a window */}
      <section className="frame">
        <div className="p-4 md:p-10">
          <figure className="overflow-hidden border bg-fd-card shadow-[0_24px_60px_-30px_rgb(0_0_0/0.35)]">
            <div className="flex items-center gap-1.5 border-b bg-fd-muted px-3 py-2">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[11px] text-fd-muted-foreground">
                qemu-system-x86_64 · fainux.img
              </span>
            </div>
            <img src={shot('desktop.webp')} alt={t.desktopAlt} width={1280} height={800} className="block w-full" />
            <figcaption className="flex flex-wrap items-center justify-between gap-6 border-t px-5 py-5">
              <div className="flex items-center gap-4">
                <span className="grid size-14 place-items-center rounded-md border bg-fd-background shadow-sm">
                  <Logo className="size-8" />
                </span>
                <div className="font-mono">
                  <div className="flex items-center gap-3 text-lg">
                    {t.showcase.name}
                    <span className="h-px w-8 bg-fd-border" />
                    <span className="font-serif text-fd-muted-foreground italic">{t.showcase.est}</span>
                  </div>
                  <div className="text-sm leading-6 text-fd-muted-foreground">
                    {t.showcase.line[0]}
                    <br />
                    {t.showcase.line[1]}
                  </div>
                </div>
              </div>
              <KeyLink href={docs} label={t.showcase.button} shortcut="D" primary />
            </figcaption>
          </figure>
        </div>
      </section>

      <Rule />

      {/* Stats */}
      <section className="frame">
        <div className="grid grid-cols-2 gap-px bg-fd-border md:grid-cols-4">
          {t.stats.map((s) => (
            <div key={s.value} className="bg-fd-background px-6 py-8 md:px-8">
              <h3 className="text-lg">{s.value}</h3>
              <p className="mt-2 font-mono text-[13px] leading-6 text-fd-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Rule />

      {/* Pillars */}
      <section className="frame">
        <Heading title={t.pillarsTitle} />
        <div className={`${cells} md:grid-cols-2 lg:grid-cols-4`}>
          {t.pillars.map((p, i) => (
            <div key={p.title} className="bg-fd-background px-6 py-8 md:px-8">
              <div className="font-mono text-xs text-fd-primary">0{i + 1}</div>
              <h3 className="mt-3 text-lg leading-snug">{p.title}</h3>
              <p className="mt-3 font-mono text-[13px] leading-6 text-fd-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Rule />

      {/* Programs */}
      <section className="frame">
        <Heading title={t.appsTitle} body={t.appsBody} link={<More href={`${docs}/programs`}>{t.allPrograms}</More>} />
        <div className={`${cells} sm:grid-cols-2 lg:grid-cols-3`}>
          {t.appGroups.map((g) => (
            <div key={g.title} className="bg-fd-background px-6 py-8 md:px-8">
              <h3 className="font-mono text-xs uppercase tracking-wider text-fd-muted-foreground">{g.title}</h3>
              <ul className="mt-4 space-y-2">
                {g.items.map((item) => (
                  <li key={item} className="font-serif text-[15px]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Rule />

      {/* Gallery */}
      <section className="frame">
        <Heading title={t.galleryTitle} />
        <div className={`${cells} md:grid-cols-2`}>
          {t.gallery.map((g) => (
            <figure key={g.src} className="flex flex-col bg-fd-background p-4 md:p-6">
              <img
                src={shot(g.src)}
                alt={g.alt}
                className="block aspect-[16/10] w-full border object-cover object-top"
              />
              <figcaption className="mt-4 font-mono text-[13px] leading-6 text-fd-muted-foreground">
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Rule />

      {/* Progress */}
      <section id="how-far-along" className="frame scroll-mt-16">
        <Heading
          title={t.progressTitle}
          body={t.progressBody}
          link={<More href={`${projectUrl}#how-far-along`}>{t.progressDetails}</More>}
        />
        <div className={`${cells} lg:grid-cols-3`}>
          {t.progress.map((g) => (
            <div key={g.title} className="flex flex-col bg-fd-background px-6 py-8 md:px-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl">{g.title}</h3>
                {g.total !== null && (
                  <span className="font-serif text-4xl font-light tabular-nums">
                    ~{g.total}
                    <span className="text-xl text-fd-muted-foreground">%</span>
                  </span>
                )}
              </div>
              {g.total !== null && (
                <div className="mt-3 h-1.5 bg-fd-muted-foreground/15">
                  <div className="h-full bg-fd-primary" style={{ width: `${g.total}%` }} />
                </div>
              )}
              <p className="mt-3 font-mono text-[13px] leading-6 text-fd-muted-foreground">{g.note}</p>
              <ul className="mt-6 space-y-3">
                {g.rows.map(([label, pct]) => (
                  <li key={label}>
                    <div className="flex justify-between gap-4 font-mono text-[13px]">
                      <span>{label}</span>
                      <span className="text-fd-muted-foreground tabular-nums">{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-[3px] bg-fd-muted-foreground/15">
                      <div className="h-full bg-fd-primary/75" style={{ width: `${pct}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Rule />

      {/* Drivers */}
      <section className="frame">
        <Heading title={t.driversTitle} />
        <dl className="border-t">
          {t.drivers.map(([name, what], i) => (
            <div
              key={name}
              className={`grid gap-1 px-6 py-4 md:grid-cols-[22rem_1fr] md:gap-6 md:px-10 ${i ? 'border-t' : ''}`}
            >
              <dt className="font-mono text-sm">{name}</dt>
              <dd className="font-mono text-[13px] leading-6 text-fd-muted-foreground">{what}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Rule />

      {/* Call to action */}
      <section className="frame bg-fd-muted">
        <div className="flex flex-col items-center px-6 py-20 text-center">
          <h2 className="text-[2rem] leading-tight tracking-tight md:text-[2.5rem]">{t.ctaTitle}</h2>
          <p className="mt-4 max-w-xl font-mono text-sm leading-7 text-fd-muted-foreground">{t.ctaBody}</p>
          <KeyLink href={`${docs}/getting-started`} label={t.ctaButton} shortcut="T" primary className="mt-8" />
        </div>
      </section>

      <Rule />

      <footer className="frame">
        <div className="px-6 py-8 font-mono text-xs leading-6 text-fd-muted-foreground md:px-10">{t.footer}</div>
      </footer>
    </main>
  );
}
