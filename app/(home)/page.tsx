import { AbiFlow } from '@/components/abi-flow';
import { AgentFlow } from '@/components/agent-flow';
import { AppIconGrid } from '@/components/app-icons';
import { ArchitectureDiagram } from '@/components/architecture';
import { Ring } from '@/components/charts';
import { ConformanceRings } from '@/components/conformance';
import { ChipIcon, FileIcon, icons, ScalesIcon, WindowIcon } from '@/components/icons';
import { KeyLink } from '@/components/key-link';
import { Logo } from '@/components/logo';
import { cells, Heading, More, Rule } from '@/components/paper';
import apps from '@/lib/apps.json';
import conformance from '@/lib/conformance.json';
import { basePath, projectUrl } from '@/lib/shared';
import { site as t } from '@/lib/site-text';

function shot(name: string) {
  return `${basePath}/screenshots/${name}`;
}

// programs, runtimes and images in the supported apps list (lib/apps.json), drivers counted apart
const appCount = apps.apps.filter((a) => a.category !== 'Drivers').length;

export default function HomePage() {
  const docs = '/docs';
  const ltp = conformance.suites.ltp;
  const ltpShare = (100 * ltp.passedOfLinux) / ltp.linux;
  const stats = [
    { value: '3', label: t.stats.formats[0], sub: t.stats.formats[1], Icon: FileIcon, href: '#how-it-is-built' },
    {
      value: `${appCount}`,
      label: t.stats.programs[0],
      sub: t.stats.programs[1],
      Icon: WindowIcon,
      href: `${docs}/apps`,
    },
    {
      value: String(t.drivers.reduce((s, d) => s + d.files.length, 0)),
      label: t.stats.drivers[0],
      sub: t.stats.drivers[1],
      Icon: ChipIcon,
      href: '#drivers',
    },
    {
      value: `${Math.round(ltpShare)}%`,
      label: t.stats.ltp[0],
      sub: t.stats.ltp[1],
      Icon: ScalesIcon,
      ring: ltpShare,
      href: `${docs}/conformance`,
    },
  ];

  return (
    <main className="paper-grid flex flex-1 flex-col">
      {/* Hero */}
      <section className="frame bg-transparent">
        <div className="flex flex-col items-center px-4 pt-8 pb-10 text-center md:px-10 md:pt-10">
          <p className="inline-flex items-center gap-2 border bg-fd-background px-3 py-1 font-mono text-xs text-fd-muted-foreground">
            <span className="size-1.5 rotate-45 bg-amber-500" />
            {t.badge}
          </p>
          <div className="mt-5 flex w-full items-center gap-6">
            <span className="hidden h-px flex-1 bg-fd-border md:block" />
            <h1 className="max-w-4xl text-[2.25rem] font-light italic leading-[1.1] tracking-[-0.02em] md:text-[3rem]">
              {t.heroTitle[0]}
              <br />
              {t.heroTitle[1]}
            </h1>
            <span className="hidden h-px flex-1 bg-fd-border md:block" />
          </div>
          <p className="mt-4 max-w-2xl font-mono text-sm leading-7 text-fd-muted-foreground">
            {t.heroBody}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <KeyLink href={`${docs}/getting-started`} label={t.getStarted} shortcut="G" primary />
            <KeyLink href={`${docs}/programs`} label={t.whatRuns} shortcut="W" />
            <KeyLink href={projectUrl} label={t.source} shortcut="S" />
          </div>
          <div className="mt-8 w-full max-w-6xl text-left">
            <figure className="overflow-hidden border bg-fd-card shadow-[0_24px_60px_-30px_rgb(0_0_0/0.35)]">
              <div className="flex items-center gap-1.5 border-b bg-fd-muted px-3 py-2">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-[11px] text-fd-muted-foreground">
                  qemu-system-x86_64 · fainux.img
                </span>
              </div>
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={shot('desktop-poster.webp')}
                width={1280}
                height={800}
                aria-label={t.desktopAlt}
                className="block aspect-[16/10] w-full bg-fd-muted"
              >
                <source src={shot('desktop.mp4')} type="video/mp4" />
              </video>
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
        </div>
      </section>

      <Rule />

      {/* Three kinds of binaries, one kernel */}
      <section className="frame">
        <div className="flex justify-center px-6 py-12">
          <AbiFlow />
        </div>
      </section>

      <Rule />

      {/* Stats */}
      <section className="frame">
        <div className="grid grid-cols-2 gap-px bg-fd-border md:grid-cols-4">
          {stats.map((st) => (
            <a
              key={st.label}
              href={st.href}
              className="group flex flex-col gap-3 bg-fd-background px-6 py-7 transition-colors hover:bg-fd-card md:px-8"
            >
              <span className="flex items-center justify-between">
                <span className="font-serif text-[2.6rem] font-light leading-none tabular-nums">{st.value}</span>
                {st.ring !== undefined ? (
                  <Ring value={st.ring} size={40} stroke={5} label={`${st.value} ${st.label}`} />
                ) : (
                  <st.Icon className="size-7 text-fd-primary/70 transition-colors group-hover:text-fd-primary" />
                )}
              </span>
              <span>
                <span className="block font-mono text-[13px]">{st.label}</span>
                <span className="mt-1 block font-mono text-[11.5px] leading-5 text-fd-muted-foreground">{st.sub}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <Rule />

      {/* Pillars */}
      <section className="frame">
        <Heading title={t.pillarsTitle} />
        <div className={`${cells} md:grid-cols-2 lg:grid-cols-4`}>
          {t.pillars.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <div key={p.title} className="flex flex-col bg-fd-background px-6 py-8 md:px-8">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-md border border-[var(--key-border)] bg-[var(--key-bg)] text-fd-primary">
                    <Icon className="size-6" />
                  </span>
                  <span className="font-mono text-xs text-fd-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg leading-snug">{p.title}</h3>
                <p className="mt-2 font-mono text-[12.5px] leading-6 text-fd-muted-foreground">{p.line}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {p.chips.map((c) => (
                    <li key={c} className="border bg-fd-card px-1.5 py-0.5 font-mono text-[11px]">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <Rule />

      {/* For AI agents */}
      <section id="ai-agents" className="frame scroll-mt-16">
        <Heading
          title={t.agentsTitle}
          body={t.agentsBody}
          link={<More href={`${docs}/ai-agents`}>{t.agentsMore}</More>}
        />
        <div className="border-t p-4 md:p-10">
          <AgentFlow />
        </div>
        <div className={`${cells} md:grid-cols-2 lg:grid-cols-4`}>
          {t.agents.map((p) => {
            const Icon = icons[p.icon];
            return (
              <div key={p.title} className="flex flex-col bg-fd-background px-6 py-8 md:px-8">
                <span className="grid size-11 place-items-center rounded-md border border-[var(--key-border)] bg-[var(--key-bg)] text-fd-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg leading-snug">{p.title}</h3>
                <p className="mt-2 font-mono text-[12.5px] leading-6 text-fd-muted-foreground">{p.line}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {p.chips.map((c) => (
                    <li key={c} className="bg-fd-muted px-1.5 py-0.5 font-mono text-[11px]">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="border-t px-6 py-6 md:px-10">
          <p className="font-mono text-sm leading-7 text-fd-muted-foreground">{t.agentsTasks}</p>
        </div>
      </section>

      <Rule />

      {/* Architecture */}
      <section id="how-it-is-built" className="frame scroll-mt-16">
        <Heading title={t.archTitle} body={t.archBody} link={<More href={`${docs}/architecture`}>{t.archMore}</More>} />
        <div className="border-t p-4 md:p-10">
          <ArchitectureDiagram className="overflow-hidden border" />
        </div>
      </section>

      <Rule />

      {/* Programs */}
      <section className="frame">
        <Heading title={t.appsTitle} body={t.appsBody} link={<More href={`${docs}/apps`}>{t.allPrograms}</More>} />
        <div className="border-t px-6 py-8 md:px-10">
          <AppIconGrid />
        </div>
      </section>

      <Rule />

      {/* Gallery */}
      <section className="frame">
        <Heading title={t.galleryTitle} />
        <div className={`${cells} md:grid-cols-2`}>
          {t.gallery.map((g) => (
            <figure key={g.src} className="group flex flex-col bg-fd-background p-4 md:p-6">
              <div className="relative overflow-hidden border">
                <img
                  src={shot(g.src)}
                  alt={g.alt}
                  loading="lazy"
                  className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 border bg-fd-background/90 px-2 py-0.5 font-mono text-xs backdrop-blur">
                  {g.title}
                </span>
              </div>
              <figcaption className="mt-3 font-mono text-[12px] leading-5 text-fd-muted-foreground">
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
                <h3 className="text-xl">
                  {g.title}
                  <span className="mt-1 block font-mono text-[12px] leading-5 text-fd-muted-foreground">{g.note}</span>
                </h3>
                {g.total !== null && (
                  <Ring value={g.total} size={76} stroke={6} label={`${g.title}: about ${g.total}%`}>
                    <span className="font-serif text-lg tabular-nums">~{g.total}%</span>
                  </Ring>
                )}
              </div>
              <ul className="mt-6 space-y-3">
                {g.rows.map(([label, pct]) => (
                  <li key={label}>
                    <div className="flex justify-between gap-4 font-mono text-[13px]">
                      <span>{label}</span>
                      <span className="text-fd-muted-foreground tabular-nums">{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-[2px] bg-fd-muted-foreground/12">
                      <div
                        className="bar-grow h-full rounded-r-[3px]"
                        style={{
                          width: `${pct}%`,
                          background: `color-mix(in oklab, var(--color-fd-primary) ${35 + pct * 0.65}%, transparent)`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Rule />

      {/* Conformance */}
      <section className="frame">
        <Heading
          title={t.conformanceTitle}
          body={t.conformanceBody}
          link={<More href={`${docs}/conformance`}>{t.conformanceMore}</More>}
        />
        <ConformanceRings />
      </section>

      <Rule />

      {/* Drivers */}
      <section id="drivers" className="frame scroll-mt-16">
        <Heading title={t.driversTitle} />
        <div className={`${cells} sm:grid-cols-2 lg:grid-cols-3`}>
          {t.drivers.map((d) => (
            <div key={d.files[0]} className="flex gap-4 bg-fd-background px-6 py-6 md:px-8">
              <ChipIcon className="mt-0.5 size-8 shrink-0 text-fd-primary/70" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-fd-muted-foreground">
                  {d.vendor}
                </div>
                <h3 className="mt-1 text-[17px] leading-snug">{d.what}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {d.files.map((f) => (
                    <li key={f} className="bg-fd-muted px-1.5 py-0.5 font-mono text-[11px]">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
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
