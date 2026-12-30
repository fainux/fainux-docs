import { AgainstBars, Ring, SplitBar, statusParts, Tip } from '@/components/charts';
import { cn } from '@/lib/cn';
import data from '@/lib/conformance.json';

// The conformance page's counts: lib/conformance.json, written by `python tools/conformance.py site DIR` in
// fainux's repository from its last runs of Wine's conformance tests and the Linux Test Project.

type Pair = [number, number, string?];

interface Point {
  date: string;
  commit: string;
  ltp?: Pair;
  wine64?: Pair;
  wine32?: Pair;
  note?: string;
}

function pct(a: number, b: number) {
  return b ? `${((100 * a) / b).toFixed(1)}%` : '-';
}

function share(a: number, b: number) {
  return b ? (100 * a) / b : 0;
}

function Card({
  title,
  passed,
  of,
  against,
  byStatus,
  total,
  unit,
  wine,
  foot,
}: {
  title: string;
  passed: number;
  of: number;
  against: string;
  byStatus: Record<string, number>;
  total: number;
  unit: string;
  /** Wine on Linux, for the same whole */
  wine?: number;
  foot: string;
}) {
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-5 border bg-fd-card p-5">
      <div className="w-64">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fd-muted-foreground">{title}</div>
        <div className="mt-4 flex items-center gap-4">
          <Ring value={share(passed, of)} size={92} label={`${pct(passed, of)} ${against}`}>
            <span className="font-serif text-xl tabular-nums">{pct(passed, of)}</span>
          </Ring>
          <div>
            <div className="font-mono text-lg tabular-nums">
              {passed}
              <span className="text-fd-muted-foreground"> / {of}</span>
            </div>
            <p className="mt-1 font-mono text-[11.5px] leading-5 text-fd-muted-foreground">{against}</p>
          </div>
        </div>
      </div>
      <div className="flex min-w-64 flex-1 flex-col justify-center gap-5">
        {wine !== undefined && (
          <AgainstBars
            of={of}
            ofLabel="units Windows 11 passes"
            rows={[
              { label: 'fainux', value: passed, color: 'bg-[var(--series-1)]', strong: true },
              { label: 'Wine on Linux', value: wine, color: 'bg-[var(--series-2)]' },
            ]}
          />
        )}
        <div>
          <div className="mb-2 font-mono text-[10.5px] uppercase tracking-wider text-fd-muted-foreground">
            All {total} {unit}, this run
          </div>
          <SplitBar parts={statusParts(byStatus)} />
        </div>
        <p className="font-mono text-[10.5px] text-fd-muted-foreground">{foot}</p>
      </div>
    </div>
  );
}

/** The three numbers: of the tests the real system passes, how many fainux passes. */
export function ConformanceSummary() {
  const { ltp, wine64, wine32 } = data.suites;
  return (
    <div className="not-prose my-6 grid gap-3">
      <Card
        title="Linux Test Project, system calls"
        passed={ltp.passedOfLinux}
        of={ltp.linux}
        against="of the tests Linux passes (WSL 2, as nobody)"
        byStatus={ltp.byStatus}
        total={ltp.tests}
        unit="tests"
        foot={`${ltp.date} · ${ltp.commit}`}
      />
      <Card
        title="Wine's tests, 64-bit"
        passed={wine64.passedOfWin11}
        of={wine64.win11}
        against="of the units Windows 11 passes"
        wine={wine64.wineOfWin11}
        byStatus={wine64.byStatus}
        total={wine64.units}
        unit="units"
        foot={`${wine64.date} · ${wine64.commit} · winetest ${wine64.build}`}
      />
      <Card
        title="Wine's tests, 32-bit (WoW64)"
        passed={wine32.passedOfWin11}
        of={wine32.win11}
        against="of the units Windows 11 passes"
        wine={wine32.wineOfWin11}
        byStatus={wine32.byStatus}
        total={wine32.units}
        unit="units"
        foot={`${wine32.date} · ${wine32.commit} · winetest ${wine32.build}`}
      />
    </div>
  );
}

/** The home page's view of the same three numbers: rings, and what each is of. */
export function ConformanceRings() {
  const { ltp, wine64, wine32 } = data.suites;
  const rings = [
    { title: 'Linux Test Project', a: ltp.passedOfLinux, b: ltp.linux, of: 'system call tests Linux passes' },
    { title: 'Wine’s tests, 64-bit', a: wine64.passedOfWin11, b: wine64.win11, of: 'units Windows 11 passes' },
    { title: 'Wine’s tests, 32-bit', a: wine32.passedOfWin11, b: wine32.win11, of: 'units Windows 11 passes' },
  ];
  return (
    <div className="grid gap-px border-t bg-fd-border sm:grid-cols-3">
      {rings.map((r) => (
        <div key={r.title} className="flex items-center gap-5 bg-fd-background px-6 py-8 md:px-8">
          <Ring value={share(r.a, r.b)} size={104} stroke={8} label={`${r.title}: ${pct(r.a, r.b)} of the ${r.of}`}>
            <span className="font-serif text-2xl font-light tabular-nums">{pct(r.a, r.b)}</span>
          </Ring>
          <div>
            <h3 className="text-lg leading-snug">{r.title}</h3>
            <p className="mt-1 font-mono text-[12px] leading-5 text-fd-muted-foreground">
              <span className="text-fd-foreground tabular-nums">
                {r.a} / {r.b}
              </span>{' '}
              {r.of}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

const series = [
  { key: 'ltp', label: 'LTP', color: 'var(--series-1)' },
  { key: 'wine64', label: 'Wine 64-bit', color: 'var(--series-2)' },
  { key: 'wine32', label: 'Wine 32-bit', color: 'var(--series-3)' },
] as const;

/** How the three shares moved, export by export: one line each, a dot where a suite was run again. */
export function ConformanceTrend() {
  const points = data.history as unknown as Point[];
  const n = points.length;
  const x = (i: number) => (n > 1 ? (100 * i) / (n - 1) : 50);
  const y = (v: number) => 100 - v;
  return (
    <div className="not-prose my-6 border bg-fd-card p-5">
      <ul className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11.5px] text-fd-muted-foreground">
        {series.map((s) => {
          const last = points[n - 1]?.[s.key];
          return (
            <li key={s.key} className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 rounded" style={{ background: s.color }} />
              {s.label}
              {last && <span className="text-fd-foreground tabular-nums">{pct(last[0], last[1])}</span>}
            </li>
          );
        })}
      </ul>
      <div className="mt-4 grid grid-cols-[2.25rem_1fr] gap-2">
        <div className="relative h-56 font-mono text-[10px] text-fd-muted-foreground">
          {[100, 75, 50, 25, 0].map((v) => (
            <span key={v} className="absolute right-0 -translate-y-1/2 tabular-nums" style={{ top: `${y(v)}%` }}>
              {v}%
            </span>
          ))}
        </div>
        <div>
          <div className="relative h-56">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-visible"
              aria-hidden="true"
            >
              {[0, 25, 50, 75, 100].map((v) => (
                <line
                  key={v}
                  x1={0}
                  x2={100}
                  y1={y(v)}
                  y2={y(v)}
                  stroke="var(--color-fd-border)"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {series.map((s) => {
                const pts = points.flatMap((p, i) => {
                  const v = p[s.key];
                  return v ? [`${x(i)},${y(share(v[0], v[1]))}`] : [];
                });
                return (
                  <polyline
                    key={s.key}
                    points={pts.join(' ')}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={2}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </svg>
            {series.flatMap((s) =>
              points.map((p, i) => {
                const v = p[s.key];
                const prev = i ? points[i - 1][s.key] : undefined;
                if (!v || (prev && prev[2] !== undefined && prev[2] === v[2])) return null;
                return (
                  <Tip
                    key={`${s.key}-${p.commit}`}
                    tip={
                      <>
                        <b className="font-medium">{s.label}</b> · {p.date} · {p.commit}
                        <br />
                        {v[0]} / {v[1]} ({pct(v[0], v[1])})
                      </>
                    }
                    className="absolute block size-4 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${x(i)}%`, top: `${y(share(v[0], v[1]))}%` }}
                  >
                    <span
                      className="absolute inset-1 rounded-full ring-2 ring-fd-card transition-transform group-hover/tip:scale-150"
                      style={{ background: s.color }}
                    />
                  </Tip>
                );
              }),
            )}
          </div>
          <div className="relative mt-2 h-4 font-mono text-[10px] text-fd-muted-foreground">
            {points.map((p, i) => (
              <span
                key={p.commit}
                className={cn(
                  'absolute',
                  i === 0 ? '' : i === n - 1 ? '-translate-x-full' : '-translate-x-1/2',
                  i % 2 && i !== n - 1 && n > 6 ? 'max-sm:hidden' : '',
                )}
                style={{ left: `${x(i)}%` }}
              >
                {p.commit}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 font-mono text-[10.5px] text-fd-muted-foreground">
        Share of what the real system passes, at each export; a dot where the suite was run again.
      </p>
    </div>
  );
}

function Cell({ p, prev }: { p?: Pair; prev?: Pair }) {
  if (!p) return <td className="text-fd-muted-foreground">-</td>;
  // a suite not run again since the last point repeats its numbers: shown faded
  const again = prev?.[2] !== undefined && prev[2] === p[2];
  const d = prev && !again && prev[1] === p[1] ? p[0] - prev[0] : 0;
  return (
    <td className={again ? 'text-fd-muted-foreground' : undefined}>
      {p[0]} / {p[1]} <span className="text-fd-muted-foreground">({pct(p[0], p[1])})</span>
      {d !== 0 && (
        <span
          className={d > 0 ? 'ml-1.5 text-emerald-600 dark:text-emerald-400' : 'ml-1.5 text-red-600 dark:text-red-400'}
        >
          {d > 0 ? `+${d}` : d}
        </span>
      )}
    </td>
  );
}

/** Every export of the results: the record of how the counts moved, newest first. */
export function ConformanceHistory() {
  const points = data.history as unknown as Point[];
  const rows = points.map((p, i) => ({ p, prev: i ? points[i - 1] : undefined })).reverse();
  return (
    <table className="font-mono text-[13px]">
      <thead>
        <tr>
          <th>Date</th>
          <th>Commit</th>
          <th>LTP</th>
          <th>Wine 64-bit</th>
          <th>Wine 32-bit</th>
          <th>Note</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ p, prev }) => (
          <tr key={p.commit}>
            <td>{p.date}</td>
            <td>{p.commit}</td>
            <Cell p={p.ltp} prev={prev?.ltp} />
            <Cell p={p.wine64} prev={prev?.wine64} />
            <Cell p={p.wine32} prev={prev?.wine32} />
            <td className="font-sans text-fd-muted-foreground">{p.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
