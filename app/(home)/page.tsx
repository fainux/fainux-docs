import Link from 'next/link';
import { basePath, projectUrl } from '@/lib/shared';
import { site as t } from '@/lib/site-text';

function shot(name: string) {
  return `${basePath}/screenshots/${name}`;
}

export default function HomePage() {
  const docs = '/docs';

  return (
    <main className="flex flex-col">
      {/* Hero */}
      <section className="hero-glow relative overflow-hidden border-b">
        <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-12 md:pt-24">
          <p className="inline-flex items-center gap-2 rounded-full border bg-fd-card/70 px-3 py-1 text-xs text-fd-muted-foreground backdrop-blur">
            <span className="size-1.5 rounded-full bg-amber-500" />
            {t.badge}
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            {t.heroTitle[0]}
            <br />
            <span className="lotus-text">{t.heroTitle[1]}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-fd-muted-foreground md:text-lg">{t.heroBody}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`${docs}/getting-started`}
              className="rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              {t.getStarted}
            </Link>
            <Link
              href={`${docs}/programs`}
              className="rounded-lg border bg-fd-card px-5 py-2.5 text-sm font-medium transition-colors hover:bg-fd-accent"
            >
              {t.whatRuns}
            </Link>
            <a
              href={projectUrl}
              className="rounded-lg px-5 py-2.5 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground"
            >
              {t.source} →
            </a>
          </div>

          <figure className="mt-14 overflow-hidden rounded-xl border bg-fd-card shadow-2xl shadow-blue-900/10">
            <div className="flex items-center gap-1.5 border-b bg-fd-muted/60 px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-fd-border" />
              <span className="size-2.5 rounded-full bg-fd-border" />
              <span className="size-2.5 rounded-full bg-fd-border" />
              <span className="ml-3 font-mono text-xs text-fd-muted-foreground">qemu-system-x86_64 · fainux.img</span>
            </div>
            <img src={shot('desktop.webp')} alt={t.desktopAlt} width={1280} height={800} className="block w-full" />
          </figure>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-px bg-fd-border md:grid-cols-4">
          {t.stats.map((s) => (
            <div key={s.value} className="bg-fd-background px-6 py-8">
              <div className="text-xl font-semibold tracking-tight">{s.value}</div>
              <div className="mt-1 text-sm text-fd-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.pillarsTitle}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.pillars.map((p, i) => (
            <div key={p.title} className="rounded-xl border bg-fd-card p-6">
              <div className="font-mono text-xs text-fd-primary">0{i + 1}</div>
              <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Programs */}
      <section className="border-y bg-fd-muted/30">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.appsTitle}</h2>
              <p className="mt-2 text-fd-muted-foreground">{t.appsBody}</p>
            </div>
            <Link href={`${docs}/programs`} className="text-sm font-medium text-fd-primary hover:underline">
              {t.allPrograms} →
            </Link>
          </div>
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {t.appGroups.map((g) => (
              <div key={g.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-fd-muted-foreground">{g.title}</h3>
                <ul className="mt-3 space-y-2">
                  {g.items.map((item) => (
                    <li key={item} className="text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.galleryTitle}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-[1.6fr_1fr]">
          {t.gallery.map((g) => (
            <figure key={g.src} className="flex flex-col overflow-hidden rounded-xl border bg-fd-card">
              <img src={shot(g.src)} alt={g.alt} className="block aspect-[16/10] w-full object-cover object-top" />
              <figcaption className="border-t p-4 text-sm text-fd-muted-foreground">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Drivers */}
      <section className="border-t">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.driversTitle}</h2>
          <dl className="mt-10 divide-y rounded-xl border bg-fd-card">
            {t.drivers.map(([name, what]) => (
              <div key={name} className="grid gap-1 px-6 py-4 md:grid-cols-[22rem_1fr] md:gap-6">
                <dt className="font-mono text-sm">{name}</dt>
                <dd className="text-sm text-fd-muted-foreground">{what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Progress */}
      <section className="border-t bg-fd-muted/30">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.progressTitle}</h2>
              <p className="mt-2 max-w-2xl text-fd-muted-foreground">{t.progressBody}</p>
            </div>
            <a href={`${projectUrl}#how-far-along`} className="text-sm font-medium text-fd-primary hover:underline">
              {t.progressDetails} →
            </a>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {t.progress.map((g) => (
              <div key={g.title} className="flex flex-col rounded-xl border bg-fd-card p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold">{g.title}</h3>
                  {g.total !== null && (
                    <span className="text-3xl font-semibold tracking-tight tabular-nums">
                      ~{g.total}
                      <span className="text-lg text-fd-muted-foreground">%</span>
                    </span>
                  )}
                </div>
                {g.total !== null && (
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-fd-muted-foreground/15">
                    <div className="h-full rounded-full bg-fd-primary" style={{ width: `${g.total}%` }} />
                  </div>
                )}
                <p className="mt-3 text-sm text-fd-muted-foreground">{g.note}</p>
                <ul className="mt-6 space-y-3">
                  {g.rows.map(([label, pct]) => (
                    <li key={label}>
                      <div className="flex justify-between gap-4 text-sm">
                        <span>{label}</span>
                        <span className="font-mono text-xs text-fd-muted-foreground tabular-nums">{pct}%</span>
                      </div>
                      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-fd-muted-foreground/15">
                        <div className="h-full rounded-full bg-fd-primary/70" style={{ width: `${pct}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="hero-glow border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-6 py-20 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.ctaTitle}</h2>
            <p className="mt-2 max-w-xl text-fd-muted-foreground">{t.ctaBody}</p>
          </div>
          <Link
            href={`${docs}/getting-started`}
            className="rounded-lg bg-fd-primary px-6 py-3 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            {t.ctaButton}
          </Link>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto w-full max-w-6xl px-6 py-8 text-xs text-fd-muted-foreground">{t.footer}</div>
      </footer>
    </main>
  );
}
