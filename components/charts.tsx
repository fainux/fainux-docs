import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/cn';

// Small charts drawn as plain SVG and HTML, for the server to render: a ring for one share, a bar
// split into parts, and bars set against a whole. Hover tooltips are CSS, so they need no script.

/** One share as a ring, the number in its middle. */
export function Ring({
  value,
  size = 96,
  stroke = 7,
  children,
  className,
  label,
}: {
  /** 0 to 100 */
  value: number;
  size?: number;
  stroke?: number;
  children?: ReactNode;
  className?: string;
  /** what the ring says, for screen readers */
  label: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={cn('relative shrink-0', className)} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} role="img" aria-label={label}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-fd-muted-foreground/15"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--color-fd-primary)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(c * v) / 100} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="ring-draw"
          style={{ ['--ring-c' as string]: c }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}

/** A hover card above whatever it wraps. */
export function Tip({
  tip,
  children,
  className,
  style,
}: {
  tip: ReactNode;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={cn('group/tip relative', className)} style={style}>
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-20 w-max max-w-64 -translate-x-1/2 border bg-fd-popover px-2.5 py-1.5 font-mono text-[11px] leading-5 text-fd-popover-foreground opacity-0 shadow-md transition-opacity group-hover/tip:opacity-100"
      >
        {tip}
      </span>
    </span>
  );
}

export interface Part {
  key: string;
  label: string;
  value: number;
  /** a background class for the part's fill */
  color: string;
}

/** One bar split into parts, with a 2px gap between them, and a legend under it. */
export function SplitBar({
  parts,
  height = 'h-2.5',
  legend = true,
  className,
}: {
  parts: Part[];
  height?: string;
  legend?: boolean;
  className?: string;
}) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const shown = parts.filter((p) => p.value > 0);
  return (
    <div className={className}>
      <div className={cn('flex w-full gap-[2px]', height)}>
        {shown.map((p, i) => (
          <Tip
            key={p.key}
            tip={`${p.label}: ${p.value} (${((100 * p.value) / total).toFixed(1)}%)`}
            className={cn(
              'block h-full transition-[filter] hover:brightness-110',
              p.color,
              i === 0 && 'rounded-l-[3px]',
              i === shown.length - 1 && 'rounded-r-[3px]',
            )}
            style={{ flexGrow: p.value, flexBasis: 0, minWidth: 3 }}
          />
        ))}
      </div>
      {legend && (
        <ul className="mt-2.5 flex flex-wrap gap-x-3.5 gap-y-1 font-mono text-[11px] text-fd-muted-foreground">
          {shown.map((p) => (
            <li key={p.key} className="inline-flex items-center gap-1.5">
              <span className={cn('size-2 rounded-[2px]', p.color)} />
              {p.label} <span className="tabular-nums text-fd-foreground">{p.value}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Bars against one whole: how far each got of the same total. */
export function AgainstBars({
  rows,
  of,
  ofLabel,
}: {
  rows: { label: string; value: number; color: string; strong?: boolean }[];
  of: number;
  ofLabel: string;
}) {
  return (
    <div>
      <ul className="space-y-2">
        {rows.map((r) => (
          <li key={r.label} className="grid grid-cols-[6.5rem_1fr_2.75rem] items-center gap-2.5">
            <span className={cn('font-mono text-[11px]', r.strong ? 'text-fd-foreground' : 'text-fd-muted-foreground')}>
              {r.label}
            </span>
            <Tip tip={`${r.label}: ${r.value} of ${of} ${ofLabel}`} className="block">
              <span className="block h-2 bg-fd-muted-foreground/12 rounded-[2px]">
                <span
                  className={cn('block h-full rounded-r-[3px] bar-grow', r.color)}
                  style={{ width: `${(100 * r.value) / of}%` }}
                />
              </span>
            </Tip>
            <span className="text-right font-mono text-[11px] tabular-nums text-fd-foreground">
              {((100 * r.value) / of).toFixed(0)}%
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 font-mono text-[10.5px] text-fd-muted-foreground">
        100% = {of} {ofLabel}
      </p>
    </div>
  );
}

/** The colors of test results: green passes, reds fail, greys don't count. */
export const statusFill: Record<string, string> = {
  pass: 'bg-emerald-500',
  fail: 'bg-red-500',
  crash: 'bg-red-800',
  broken: 'bg-orange-500',
  timeout: 'bg-purple-500',
  lost: 'bg-purple-800',
  skip: 'bg-zinc-400 dark:bg-zinc-500',
  conf: 'bg-zinc-400 dark:bg-zinc-500',
};

const statusOrder = ['pass', 'fail', 'broken', 'crash', 'timeout', 'lost', 'skip', 'conf'];

const statusLabel: Record<string, string> = {
  pass: 'pass',
  fail: 'fail',
  crash: 'crash',
  broken: 'broken',
  timeout: 'timeout',
  lost: 'lost',
  skip: 'skipped',
  conf: 'unsupported',
};

/** A suite's results by status, as parts of one bar. */
export function statusParts(byStatus: Record<string, number>): Part[] {
  return Object.entries(byStatus)
    .sort((a, b) => statusOrder.indexOf(a[0]) - statusOrder.indexOf(b[0]))
    .map(([k, v]) => ({ key: k, label: statusLabel[k] ?? k, value: v, color: statusFill[k] ?? 'bg-zinc-400' }));
}
