'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChipIcon, TerminalIcon, WindowIcon } from '@/components/icons';
import data from '@/lib/apps.json';
import { cn } from '@/lib/cn';
import { basePath, projectUrl } from '@/lib/shared';

// Every program, runtime and driver fainux runs unmodified: lib/apps.json (icons in public/apps/), kept by hand
// from fainux's README.md and docs/implementation.md. Windows programs and Linux programs are two lists; a search
// by name looks in both. The choices are kept in the address (?os=linux&q=…&category=…&bits=32) so they can be
// linked to.

type Os = 'windows' | 'linux';
type Bits = 'win64' | 'win32';

interface App {
  id: string;
  name: string;
  version: string;
  platforms: string[];
  category: string;
  icon?: string;
  aliases?: string;
  summary: string;
  source: string;
  works: string;
  limits?: string;
  doc: string;
}

const apps = data.apps as App[];
const osOf = (a: App): Os => (a.platforms.includes('linux') ? 'linux' : 'windows');
const lists: Record<Os, App[]> = {
  windows: apps.filter((a) => osOf(a) === 'windows'),
  linux: apps.filter((a) => osOf(a) === 'linux'),
};
const sides: { id: Os; label: string; sub: string; Icon: typeof WindowIcon }[] = [
  { id: 'windows', label: 'Windows programs', sub: '.exe and .sys, 64-bit and 32-bit', Icon: WindowIcon },
  { id: 'linux', label: 'Linux programs', sub: 'x86-64 ELF, X11, containers', Icon: TerminalIcon },
];

/** How well a program's name answers the search: 3 its name starts so, 2 a word of it does, 1 it is in it, 0 no. */
function score(a: App, needle: string) {
  if (!needle) return 1;
  const name = a.name.toLowerCase();
  const more = `${a.id} ${a.aliases ?? ''} ${a.version}`.toLowerCase();
  if (name.startsWith(needle)) return 3;
  const words = `${name} ${more}`.split(/[\s(),:/]+/);
  if (words.some((w) => w.startsWith(needle))) return 2;
  return name.includes(needle) || more.includes(needle) ? 1 : 0;
}

/** Two letters for a program with no icon of its own, as the home page's tiles have. */
function letters(name: string) {
  const l = name.replace(/\(.*?\)/g, '').replace(/[^A-Za-z0-9+]/g, '');
  return l.charAt(0).toUpperCase() + l.charAt(1).toLowerCase();
}

const tileTint = [
  'from-blue-500 to-indigo-600',
  'from-teal-500 to-emerald-600',
  'from-orange-500 to-red-500',
  'from-violet-500 to-fuchsia-600',
  'from-amber-500 to-orange-600',
  'from-sky-500 to-cyan-600',
];

function AppIcon({ app }: { app: App }) {
  const box = 'flex size-12 shrink-0 items-center justify-center rounded-xl border shadow-sm';
  if (app.icon) {
    return (
      <span className={cn(box, 'bg-white p-1.5')}>
        <img src={`${basePath}/apps/${app.icon}`} alt="" width={36} height={36} loading="lazy" className="size-9" />
      </span>
    );
  }
  if (app.category === 'Drivers') {
    return (
      <span className={cn(box, 'bg-zinc-700 text-zinc-100 dark:bg-zinc-800')}>
        <ChipIcon className="size-6" />
      </span>
    );
  }
  const n = [...app.id].reduce((s, c) => s + c.charCodeAt(0), 0);
  return (
    <span className={cn(box, 'bg-gradient-to-br font-serif text-lg text-white', tileTint[n % tileTint.length])}>
      {letters(app.name)}
    </span>
  );
}

const bitsLabel: Record<string, string> = { win64: '64-bit', win32: '32-bit' };

/** "Redis (redis:7-alpine)": the name, and what is in brackets, shown smaller. */
function splitName(name: string) {
  const m = name.match(/^(.*?)\s*\((.*)\)$/);
  return m ? [m[1], m[2]] : [name, ''];
}

function Card({ app }: { app: App }) {
  const [name, aside] = splitName(app.name);
  const bitsShown = app.platforms.filter((p) => p in bitsLabel);
  return (
    <li id={app.id} className="flex flex-col border bg-fd-card p-4 transition-shadow hover:shadow-md">
      <div className="flex items-center gap-3.5">
        <AppIcon app={app} />
        <div className="min-w-0 flex-1">
          <p className="leading-snug">
            <span className="font-medium">{name}</span>
            {app.version && <span className="ml-1.5 font-mono text-xs text-fd-muted-foreground">{app.version}</span>}
          </p>
          {aside && <p className="truncate font-mono text-[11px] text-fd-muted-foreground">{aside}</p>}
        </div>
        {bitsShown.length > 0 && (
          <span className="flex shrink-0 flex-col items-end gap-0.5">
            {bitsShown.map((p) => (
              <span
                key={p}
                className={cn(
                  'border px-1 font-mono text-[10px]',
                  p === 'win64'
                    ? 'border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-300'
                    : 'border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300',
                )}
              >
                {bitsLabel[p]}
              </span>
            ))}
          </span>
        )}
      </div>
      <p className="mt-3 text-sm text-fd-muted-foreground">{app.summary}</p>
      <details className="group mt-2 text-sm">
        <summary className="cursor-pointer list-none font-mono text-xs text-fd-muted-foreground select-none hover:text-fd-foreground [&::-webkit-details-marker]:hidden">
          <span className="inline-block transition-transform group-open:rotate-90">›</span> Details
        </summary>
        <div className="mt-2 space-y-2 border-l-2 pl-3 text-fd-muted-foreground">
          <p>{app.works}</p>
          {app.limits && <p className="text-amber-700 dark:text-amber-400">Not yet: {app.limits}</p>}
          <p className="font-mono text-[11px]">
            {app.category} · {app.source}
          </p>
          <a
            href={`${projectUrl}/blob/master/${app.doc}`}
            target="_blank"
            rel="noreferrer"
            className="inline-block font-mono text-xs text-fd-primary underline-offset-4 hover:underline"
          >
            How it was tested ↗
          </a>
        </div>
      </details>
    </li>
  );
}

export function AppsTable() {
  const [os, setOs] = useState<Os>('windows');
  const [q, setQ] = useState('');
  const [bits, setBits] = useState<Bits | null>(null);
  const [category, setCategory] = useState<string | null>(null);

  // the choices from the address, once, on the client (the page is exported as static HTML)
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get('os') === 'linux') setOs('linux');
    setQ(p.get('q') ?? '');
    const b = p.get('bits');
    if (b === '64' || b === '32') setBits(`win${b}`);
    const c = p.get('category');
    if (c && data.categories.includes(c)) setCategory(c);
  }, []);
  useEffect(() => {
    const p = new URLSearchParams();
    if (os === 'linux') p.set('os', 'linux');
    if (q) p.set('q', q);
    if (bits && os === 'windows') p.set('bits', bits.slice(3));
    if (category) p.set('category', category);
    const s = p.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${s ? `?${s}` : ''}${window.location.hash}`);
  }, [os, q, bits, category]);

  const needle = q.trim().toLowerCase();
  // what the search finds on each side, best answers first
  const hits = useMemo(() => {
    const find = (list: App[]) =>
      list
        .map((a, i) => ({ a, s: score(a, needle), i }))
        .filter((x) => x.s > 0)
        .sort((x, y) => (needle ? y.s - x.s : 0) || x.i - y.i)
        .map((x) => x.a);
    return { windows: find(lists.windows), linux: find(lists.linux) };
  }, [needle]);
  // a search that finds nothing on this side but something on the other shows the other
  const other: Os = os === 'windows' ? 'linux' : 'windows';
  const side: Os = needle && hits[os].length === 0 && hits[other].length > 0 ? other : os;
  const byBits = useMemo(
    () => hits[side].filter((a) => side === 'linux' || !bits || a.platforms.includes(bits)),
    [hits, side, bits],
  );
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const a of byBits) c[a.category] = (c[a.category] ?? 0) + 1;
    return c;
  }, [byBits]);
  const list = byBits.filter((a) => !category || a.category === category);
  // grouped by category in the list's order; a search shows its best answers first instead
  const groups = useMemo(() => {
    if (needle) return [{ title: '', apps: list }];
    return data.categories
      .map((c) => ({ title: c, apps: list.filter((a) => a.category === c) }))
      .filter((g) => g.apps.length);
  }, [list, needle]);

  const chip = (on: boolean) =>
    cn(
      'border px-2 py-1 font-mono text-xs transition-colors',
      on ? 'border-fd-primary bg-fd-primary text-fd-primary-foreground' : 'hover:bg-fd-accent',
    );

  return (
    <div className="not-prose my-6">
      <div className="relative">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-fd-muted-foreground"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name: Chrome, Wireshark, 钉钉, Redis…"
          aria-label="Search apps by name"
          className="w-full border-2 bg-fd-background py-3 pr-4 pl-11 text-base outline-none focus:border-fd-primary"
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2" role="tablist">
        {sides.map((s) => {
          const on = side === s.id;
          const n = hits[s.id].length;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={on}
              disabled={!!needle && n === 0}
              onClick={() => {
                setOs(s.id);
                setCategory(null);
              }}
              className={cn(
                'flex items-center gap-3 border-2 px-4 py-3 text-left transition-colors disabled:opacity-40',
                on ? 'border-fd-primary bg-fd-primary/10' : 'hover:bg-fd-accent',
              )}
            >
              <s.Icon className="size-6 shrink-0" />
              <span className="min-w-0">
                <span className="block font-medium">
                  {s.label} <span className="font-mono text-sm tabular-nums text-fd-muted-foreground">{n}</span>
                </span>
                <span className="block truncate font-mono text-[11px] text-fd-muted-foreground">{s.sub}</span>
              </span>
            </button>
          );
        })}
      </div>

      {side !== os && (
        <p className="mt-3 text-sm text-fd-muted-foreground">
          Nothing on the {os === 'windows' ? 'Windows' : 'Linux'} side is called that; these are on the{' '}
          {side === 'windows' ? 'Windows' : 'Linux'} side.
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {side === 'windows' && (
          <>
            <button type="button" className={chip(bits === null)} onClick={() => setBits(null)}>
              64- and 32-bit
            </button>
            {(['win64', 'win32'] as Bits[]).map((b) => (
              <button key={b} type="button" className={chip(bits === b)} onClick={() => setBits(bits === b ? null : b)}>
                {b === 'win64' ? '64-bit' : '32-bit (WoW64)'}
              </button>
            ))}
            <span className="mx-1 h-5 border-l" />
          </>
        )}
        <button type="button" className={chip(category === null)} onClick={() => setCategory(null)}>
          All {byBits.length}
        </button>
        {data.categories
          .filter((c) => counts[c] || category === c)
          .map((c) => (
            <button
              key={c}
              type="button"
              className={chip(category === c)}
              onClick={() => setCategory(category === c ? null : c)}
            >
              {c} <span className="tabular-nums">{counts[c] ?? 0}</span>
            </button>
          ))}
      </div>

      {list.length === 0 ? (
        <p className="mt-8 border p-6 text-center text-fd-muted-foreground">
          Nothing called that has been tried yet, which is not the same as not running: ask for it on the{' '}
          <a href={`${basePath}/wishlist/`} className="text-fd-primary underline underline-offset-4">
            wishlist
          </a>
          .
        </p>
      ) : (
        groups.map((g) => (
          <section key={g.title || 'found'} className="mt-6">
            {g.title && (
              <h3 className="mb-2 flex items-baseline gap-2 font-mono text-xs tracking-wide text-fd-muted-foreground uppercase">
                {g.title} <span className="tabular-nums">{g.apps.length}</span>
              </h3>
            )}
            <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {g.apps.map((a) => (
                <Card key={a.id} app={a} />
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
