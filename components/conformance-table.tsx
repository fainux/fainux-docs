'use client';

import { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/cn';
import { basePath } from '@/lib/shared';

// Every unit and test of the last runs, with why it failed: public/conformance/*.json, written by
// `python tools/conformance.py site DIR` in fainux's repository. What to work on next is read from here.

type Suite = 'ltp' | 'wine64' | 'wine32';
// [test, fainux's status, Linux's status, why]
type LtpRow = [string, string, string | null, string];
// [module:unit, fainux's status, Windows 11's failures (0: passed), Wine's failures, checks, failed, why]
type WineRow = [string, string, number | null, number | null, number, number, string];
// [function, modules whose tests import it, units that called it or looked it up]
type Missing = [string, number, number];

interface Row {
  name: string;
  status: string;
  /** what the real system did: passed, failed, or not known */
  real: 'pass' | 'fail' | 'none';
  realText: string;
  wine?: string;
  checks?: string;
  why: string;
}

const suites: { id: Suite; label: string; real: string }[] = [
  { id: 'ltp', label: 'LTP', real: 'Linux' },
  { id: 'wine64', label: 'Wine 64-bit', real: 'Windows 11' },
  { id: 'wine32', label: 'Wine 32-bit', real: 'Windows 11' },
];

const statusColor: Record<string, string> = {
  pass: 'bg-emerald-500',
  fail: 'bg-red-500',
  crash: 'bg-red-700',
  broken: 'bg-orange-500',
  timeout: 'bg-purple-500',
  lost: 'bg-purple-700',
  skip: 'bg-zinc-400',
  conf: 'bg-zinc-400',
};

function Status({ s }: { s: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <span className={cn('size-1.5 rotate-45', statusColor[s] ?? 'bg-zinc-400')} />
      {s}
    </span>
  );
}

function rows(suite: Suite, json: { tests?: LtpRow[]; units?: WineRow[] }): Row[] {
  if (suite === 'ltp') {
    return (json.tests ?? []).map(([name, status, host, why]) => ({
      name,
      status,
      real: host === 'pass' ? 'pass' : host ? 'fail' : 'none',
      realText: host ?? '-',
      why,
    }));
  }
  const fails = (n: number | null) => (n === null ? '-' : n === 0 ? 'pass' : `${n} failed`);
  return (json.units ?? []).map(([name, status, win11, wine, checks, failed, why]) => ({
    name,
    status,
    real: win11 === 0 ? 'pass' : win11 === null ? 'none' : 'fail',
    realText: fails(win11),
    wine: fails(wine),
    checks: checks ? `${checks - failed}/${checks}` : '',
    why,
  }));
}

const PAGE = 200;

export function ConformanceTable() {
  const [suite, setSuite] = useState<Suite>('ltp');
  const [data, setData] = useState<
    Partial<Record<Suite, { tests?: LtpRow[]; units?: WineRow[]; missing?: Missing[] }>>
  >({});
  const [todo, setTodo] = useState(true);
  const [status, setStatus] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const [shown, setShown] = useState(PAGE);
  const [view, setView] = useState<'list' | 'missing'>('list');

  useEffect(() => {
    if (data[suite]) return;
    fetch(`${basePath}/conformance/${suite}.json`)
      .then((r) => r.json())
      .then((j) => setData((d) => ({ ...d, [suite]: j })));
  }, [suite, data]);

  const all = useMemo(() => (data[suite] ? rows(suite, data[suite]) : []), [suite, data]);
  // the to-do list: what the real system passes and fainux does not
  const base = useMemo(() => all.filter((r) => !todo || (r.real === 'pass' && r.status !== 'pass')), [all, todo]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const r of base) c[r.status] = (c[r.status] ?? 0) + 1;
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }, [base]);
  const needle = q.trim().toLowerCase();
  const list = useMemo(
    () =>
      base.filter(
        (r) =>
          (!status || r.status === status) &&
          (!needle || r.name.toLowerCase().includes(needle) || r.why.toLowerCase().includes(needle)),
      ),
    [base, status, needle],
  );
  const missing = useMemo(
    () => (data[suite]?.missing ?? []).filter((m) => !needle || m[0].toLowerCase().includes(needle)),
    [data, suite, needle],
  );
  const real = suites.find((s) => s.id === suite)?.real ?? '';
  const isWine = suite !== 'ltp';

  const chip = (on: boolean) =>
    cn(
      'border px-2 py-1 font-mono text-xs transition-colors',
      on ? 'border-fd-primary bg-fd-primary text-fd-primary-foreground' : 'hover:bg-fd-accent',
    );

  return (
    <div className="not-prose my-6">
      <div className="flex flex-wrap items-center gap-2">
        {suites.map((s) => (
          <button
            key={s.id}
            type="button"
            className={chip(suite === s.id)}
            onClick={() => {
              setSuite(s.id);
              setStatus(null);
              setShown(PAGE);
              if (s.id === 'ltp') setView('list');
            }}
          >
            {s.label}
          </button>
        ))}
        <span className="mx-1 h-5 border-l" />
        <button
          type="button"
          className={chip(view === 'list' && todo)}
          onClick={() => {
            setView('list');
            setTodo(true);
          }}
        >
          To do: {real} passes, fainux does not
        </button>
        <button
          type="button"
          className={chip(view === 'list' && !todo)}
          onClick={() => {
            setView('list');
            setTodo(false);
          }}
        >
          All
        </button>
        {isWine && (
          <button type="button" className={chip(view === 'missing')} onClick={() => setView('missing')}>
            Missing functions
          </button>
        )}
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setShown(PAGE);
          }}
          placeholder={view === 'missing' ? 'Function…' : 'Name or reason…'}
          className="ml-auto w-56 border bg-fd-background px-2 py-1 font-mono text-xs outline-none focus:border-fd-primary"
        />
      </div>

      {!data[suite] ? (
        <p className="mt-6 font-mono text-sm text-fd-muted-foreground">Loading…</p>
      ) : view === 'missing' ? (
        <>
          <p className="mt-4 text-sm text-fd-muted-foreground">
            Functions fainux lacks, by how many units called them or looked them up (with <code>GetProcAddress</code>)
            and how many modules' test programs import them: where an implementation helps most.
          </p>
          <div className="mt-3 overflow-x-auto border">
            <table className="w-full font-mono text-xs">
              <thead className="bg-fd-muted text-left">
                <tr>
                  <th className="px-3 py-2">Function</th>
                  <th className="px-3 py-2 text-right">Units needing it</th>
                  <th className="px-3 py-2 text-right">Modules importing it</th>
                </tr>
              </thead>
              <tbody>
                {missing.slice(0, shown).map(([f, mods, units]) => (
                  <tr key={f} className="border-t">
                    <td className="px-3 py-1.5">{f}</td>
                    <td className="px-3 py-1.5 text-right">{units || ''}</td>
                    <td className="px-3 py-1.5 text-right">{mods || ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {missing.length > shown && (
            <button type="button" className={cn(chip(false), 'mt-3')} onClick={() => setShown(missing.length)}>
              Show all {missing.length}
            </button>
          )}
        </>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <button type="button" className={chip(status === null)} onClick={() => setStatus(null)}>
              {base.length} {todo ? 'to do' : 'in all'}
            </button>
            {counts.map(([s, n]) => (
              <button
                key={s}
                type="button"
                className={chip(status === s)}
                onClick={() => setStatus(status === s ? null : s)}
              >
                <Status s={s} /> {n}
              </button>
            ))}
          </div>
          <div className="mt-3 overflow-x-auto border">
            <table className="w-full font-mono text-xs">
              <thead className="bg-fd-muted text-left">
                <tr>
                  <th className="px-3 py-2">{isWine ? 'Unit' : 'Test'}</th>
                  <th className="px-3 py-2">fainux</th>
                  <th className="px-3 py-2">{real}</th>
                  {isWine && <th className="px-3 py-2">Wine</th>}
                  {isWine && <th className="px-3 py-2 text-right">Checks passed</th>}
                  <th className="px-3 py-2">Why it failed</th>
                </tr>
              </thead>
              <tbody>
                {list.slice(0, shown).map((r) => (
                  <tr key={r.name} className="border-t align-top">
                    <td className="whitespace-nowrap px-3 py-1.5">{r.name}</td>
                    <td className="px-3 py-1.5">
                      <Status s={r.status} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 text-fd-muted-foreground">{r.realText}</td>
                    {isWine && <td className="whitespace-nowrap px-3 py-1.5 text-fd-muted-foreground">{r.wine}</td>}
                    {isWine && <td className="px-3 py-1.5 text-right text-fd-muted-foreground">{r.checks}</td>}
                    <td className="min-w-80 break-words px-3 py-1.5 text-fd-muted-foreground">{r.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {list.length > shown && (
            <button type="button" className={cn(chip(false), 'mt-3')} onClick={() => setShown(list.length)}>
              Show all {list.length}
            </button>
          )}
        </>
      )}
    </div>
  );
}
