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

function Card({
  title,
  passed,
  of,
  against,
  foot,
}: {
  title: string;
  passed: number;
  of: number;
  against: string;
  foot: string;
}) {
  return (
    <div className="flex flex-col border bg-fd-card p-5">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fd-muted-foreground">{title}</div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-3xl font-semibold tracking-tight">{pct(passed, of)}</span>
        <span className="font-mono text-sm text-fd-muted-foreground">
          {passed} / {of}
        </span>
      </div>
      <div className="mt-2 h-1.5 w-full bg-fd-muted">
        <div className="h-full bg-fd-primary" style={{ width: pct(passed, of) }} />
      </div>
      <p className="mt-3 text-sm text-fd-muted-foreground">{against}</p>
      <p className="mt-auto pt-3 font-mono text-[11px] text-fd-muted-foreground">{foot}</p>
    </div>
  );
}

/** The three numbers: of the tests the real system passes, how many fainux passes. */
export function ConformanceSummary() {
  const { ltp, wine64, wine32 } = data.suites;
  return (
    <div className="not-prose my-6 grid gap-4 md:grid-cols-3">
      <Card
        title="Linux Test Project, system calls"
        passed={ltp.passedOfLinux}
        of={ltp.linux}
        against={`of the tests Linux passes (WSL 2, as nobody); ${ltp.byStatus.conf ?? 0} of all ${ltp.tests} report themselves unsupported here`}
        foot={`${ltp.date} · ${ltp.commit}`}
      />
      <Card
        title="Wine's tests, 64-bit"
        passed={wine64.passedOfWin11}
        of={wine64.win11}
        against={`of the units Windows 11 passes; Wine on Linux passes ${pct(wine64.wineOfWin11, wine64.win11)}`}
        foot={`${wine64.date} · ${wine64.commit} · winetest ${wine64.build}`}
      />
      <Card
        title="Wine's tests, 32-bit (WoW64)"
        passed={wine32.passedOfWin11}
        of={wine32.win11}
        against={`of the units Windows 11 passes; Wine on Linux passes ${pct(wine32.wineOfWin11, wine32.win11)}`}
        foot={`${wine32.date} · ${wine32.commit} · winetest ${wine32.build}`}
      />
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
