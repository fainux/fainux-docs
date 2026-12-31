'use client';

import { useEffect, useMemo, useState } from 'react';
import data from '@/lib/apps.json';
import { cn } from '@/lib/cn';
import { basePath, projectUrl } from '@/lib/shared';

// Every program, runtime and driver fainux runs unmodified: lib/apps.json, kept by hand from fainux's
// README.md and docs/implementation.md. Searchable, and filtered by platform and category; the filters are
// kept in the address (?q=…&platform=…&category=…) so a search can be linked to.

type Platform = keyof typeof data.platforms;

interface App {
  name: string;
  version: string;
  platforms: string[];
  category: string;
  source: string;
  works: string;
  limits?: string;
  doc: string;
}

const apps = data.apps as App[];
const platforms = Object.entries(data.platforms) as [Platform, string][];
const short: Record<Platform, string> = { win64: 'Win 64', win32: 'Win 32', linux: 'Linux' };
const tint: Record<Platform, string> = {
  win64: 'border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-300',
  win32: 'border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  linux: 'border-orange-500/40 bg-orange-500/10 text-orange-700 dark:text-orange-300',
};

function docUrl(doc: string) {
  return `${projectUrl}/blob/master/${doc}`;
}

function matches(app: App, needle: string) {
  if (!needle) return true;
  const hay = [app.name, app.version, app.category, app.source, app.works, app.limits ?? ''].join(' ').toLowerCase();
  return needle.split(/\s+/).every((w) => hay.includes(w));
}

export function AppsTable() {
  const [q, setQ] = useState('');
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [category, setCategory] = useState<string | null>(null);

  // the filters from the address, once, on the client (the page is exported as static HTML)
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setQ(p.get('q') ?? '');
    const pl = p.get('platform');
    if (pl && pl in data.platforms) setPlatform(pl as Platform);
    const c = p.get('category');
    if (c && data.categories.includes(c)) setCategory(c);
  }, []);
  useEffect(() => {
    const p = new URLSearchParams();
    if (q) p.set('q', q);
    if (platform) p.set('platform', platform);
    if (category) p.set('category', category);
    const s = p.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${s ? `?${s}` : ''}${window.location.hash}`);
  }, [q, platform, category]);

  const needle = q.trim().toLowerCase();
  const searched = useMemo(() => apps.filter((a) => matches(a, needle)), [needle]);
  const byPlatform = useMemo(
    () => searched.filter((a) => !platform || a.platforms.includes(platform)),
    [searched, platform],
  );
  const list = useMemo(() => byPlatform.filter((a) => !category || a.category === category), [byPlatform, category]);
  const categoryCounts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const a of byPlatform) c[a.category] = (c[a.category] ?? 0) + 1;
    return c;
  }, [byPlatform]);
  const platformCount = (p: Platform | null) =>
    searched.filter((a) => (!p || a.platforms.includes(p)) && (!category || a.category === category)).length;

  const chip = (on: boolean) =>
    cn(
      'border px-2 py-1 font-mono text-xs transition-colors',
      on ? 'border-fd-primary bg-fd-primary text-fd-primary-foreground' : 'hover:bg-fd-accent',
    );

  return (
    <div className="not-prose my-6">
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search: a program, a version, what it does…"
          aria-label="Search programs"
          className="min-w-64 flex-1 border bg-fd-background px-3 py-1.5 font-mono text-sm outline-none focus:border-fd-primary"
        />
        <div className="flex flex-wrap gap-1.5">
          <button type="button" className={chip(platform === null)} onClick={() => setPlatform(null)}>
            All platforms {platformCount(null)}
          </button>
          {platforms.map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={chip(platform === id)}
              onClick={() => setPlatform(platform === id ? null : id)}
            >
              {label} {platformCount(id)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <button type="button" className={chip(category === null)} onClick={() => setCategory(null)}>
          All categories
        </button>
        {data.categories.map((c) => (
          <button
            key={c}
            type="button"
            disabled={!categoryCounts[c] && category !== c}
            className={cn(chip(category === c), 'disabled:opacity-40 disabled:hover:bg-transparent')}
            onClick={() => setCategory(category === c ? null : c)}
          >
            {c} <span className="tabular-nums">{categoryCounts[c] ?? 0}</span>
          </button>
        ))}
      </div>

      <p className="mt-4 font-mono text-xs text-fd-muted-foreground" aria-live="polite">
        {list.length} of {apps.length} shown
        {(q || platform || category) && (
          <>
            {' · '}
            <button
              type="button"
              className="underline underline-offset-4 hover:text-fd-foreground"
              onClick={() => {
                setQ('');
                setPlatform(null);
                setCategory(null);
              }}
            >
              clear filters
            </button>
          </>
        )}
      </p>

      <div className="mt-2 overflow-x-auto border">
        <table className="w-full text-sm">
          <thead className="bg-fd-muted text-left font-mono text-xs">
            <tr>
              <th className="px-3 py-2">Program</th>
              <th className="px-3 py-2">Platform</th>
              <th className="px-3 py-2">Category</th>
              <th className="px-3 py-2">What was checked</th>
              <th className="px-3 py-2">Docs</th>
            </tr>
          </thead>
          <tbody>
            {list.map((a) => (
              <tr key={a.name} className="border-t align-top">
                <td className="min-w-48 px-3 py-2">
                  <span className="font-medium">{a.name}</span>
                  {a.version && <span className="ml-1.5 font-mono text-xs text-fd-muted-foreground">{a.version}</span>}
                  <span className="block font-mono text-[11px] text-fd-muted-foreground">{a.source}</span>
                </td>
                <td className="px-3 py-2">
                  <span className="flex flex-wrap gap-1">
                    {a.platforms.map((p) => (
                      <span
                        key={p}
                        title={data.platforms[p as Platform]}
                        className={cn(
                          'whitespace-nowrap border px-1.5 py-0.5 font-mono text-[11px]',
                          tint[p as Platform],
                        )}
                      >
                        {short[p as Platform]}
                      </span>
                    ))}
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-2">
                  <button
                    type="button"
                    className="font-mono text-xs text-fd-muted-foreground underline-offset-4 hover:text-fd-foreground hover:underline"
                    onClick={() => setCategory(a.category)}
                  >
                    {a.category}
                  </button>
                </td>
                <td className="min-w-80 px-3 py-2 text-fd-muted-foreground">
                  {a.works}
                  {a.limits && (
                    <span className="mt-1 block text-amber-700 dark:text-amber-400">Not yet: {a.limits}</span>
                  )}
                </td>
                <td className="whitespace-nowrap px-3 py-2 font-mono text-xs">
                  <a
                    href={docUrl(a.doc)}
                    className="text-fd-primary underline-offset-4 hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {a.doc.startsWith('README') ? 'README' : 'notes'} ↗
                  </a>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr>
                <td colSpan={5} className="px-3 py-6 text-center text-fd-muted-foreground">
                  Nothing matches. Not on the list means not tried yet, not that it cannot run: ask for it on the{' '}
                  <a href={`${basePath}/wishlist/`} className="text-fd-primary underline underline-offset-4">
                    wishlist
                  </a>
                  .
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
