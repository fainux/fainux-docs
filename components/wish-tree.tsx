import type { Height, Wish, WishStatus } from '@/lib/wishlist-text';

// The wishlist as a tree: every wish a fruit at the height it hangs, picked ones in green.
// Each fruit links to its card.

const W = 640;
const H = 380;

const bands: Record<Height, { y: number; half: number; label: string }> = {
  top: { y: 92, half: 120, label: 'Top of the tree' },
  mid: { y: 172, half: 200, label: 'Higher up' },
  low: { y: 250, half: 236, label: 'Low-hanging' },
};

const fill: Record<WishStatus, string> = {
  granted: 'fill-emerald-500',
  partly: 'fill-amber-500',
  open: 'fill-[var(--color-fd-background)]',
};

const ink: Record<WishStatus, string> = {
  granted: 'fill-white',
  partly: 'fill-white',
  open: 'fill-[var(--color-fd-primary)]',
};

export function WishTree({ wishes, labels }: { wishes: Wish[]; labels: Record<WishStatus, string> }) {
  const numbered = wishes.map((w, i) => ({ w, n: i + 1 }));
  const fruits = (['top', 'mid', 'low'] as const).flatMap((h) => {
    const row = numbered.filter(({ w }) => w.height === h);
    const { y, half } = bands[h];
    return row.map(({ w, n }, i) => {
      const x = row.length === 1 ? W / 2 : W / 2 - half + (2 * half * (i + 0.5)) / row.length;
      return { w, n, x, y: y + (i % 2 ? 10 : -8) };
    });
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-labelledby="wish-tree-title">
      <title id="wish-tree-title">Every wish as a fruit on a tree, at the height it hangs</title>

      {/* Ground and trunk */}
      <line x1={60} x2={W - 60} y1={H - 18} y2={H - 18} className="stroke-fd-border" strokeWidth={1.5} />
      <path
        d={`M${W / 2 - 16} ${H - 18} C ${W / 2 - 10} 300, ${W / 2 - 8} 260, ${W / 2 - 6} 210 L ${W / 2 + 6} 210 C ${W / 2 + 8} 260, ${W / 2 + 10} 300, ${W / 2 + 16} ${H - 18} Z`}
        className="fill-amber-900/25 dark:fill-amber-200/15"
      />
      <path
        d={`M${W / 2} 240 C ${W / 2 - 40} 225, ${W / 2 - 90} 230, ${W / 2 - 130} 215 M${W / 2} 230 C ${W / 2 + 50} 215, ${W / 2 + 100} 220, ${W / 2 + 140} 200`}
        className="stroke-amber-900/25 dark:stroke-amber-200/15"
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />

      {/* Canopy */}
      <g className="fill-emerald-600 dark:fill-emerald-400" opacity={0.11}>
        <ellipse cx={W / 2} cy={110} rx={170} ry={92} />
        <ellipse cx={W / 2 - 140} cy={190} rx={150} ry={80} />
        <ellipse cx={W / 2 + 140} cy={190} rx={150} ry={80} />
        <ellipse cx={W / 2} cy={200} rx={190} ry={80} />
        <ellipse cx={W / 2 - 210} cy={245} rx={90} ry={50} />
        <ellipse cx={W / 2 + 210} cy={245} rx={90} ry={50} />
      </g>

      {/* Heights */}
      {(['top', 'mid', 'low'] as const).map((h) => (
        <g key={h}>
          <line
            x1={8}
            x2={W - 8}
            y1={bands[h].y}
            y2={bands[h].y}
            className="stroke-fd-muted-foreground/25"
            strokeDasharray="3 5"
          />
          <a href={`#${h}`}>
            <text
              x={8}
              y={bands[h].y - 6}
              className="fill-fd-muted-foreground font-mono text-[11px] uppercase tracking-wider hover:fill-fd-primary"
            >
              {bands[h].label}
            </text>
          </a>
        </g>
      ))}

      {/* Fruit */}
      {fruits.map(({ w, n, x, y }) => (
        <a key={n} href={`#wish-${n}`} className="group">
          <title>{`#${String(n).padStart(2, '0')} ${w.title} · ${labels[w.status]}`}</title>
          <line
            x1={x}
            x2={x}
            y1={y - 22}
            y2={y - 13}
            className="stroke-amber-900/40 dark:stroke-amber-200/30"
            strokeWidth={1.5}
          />
          <circle
            cx={x}
            cy={y}
            r={14}
            className={`${fill[w.status]} stroke-[var(--color-fd-background)] transition-transform`}
            strokeWidth={3}
            style={{ transformOrigin: `${x}px ${y}px` }}
          />
          {w.status === 'open' && (
            <circle cx={x} cy={y} r={12.5} fill="none" className="stroke-fd-primary" strokeWidth={1.5} />
          )}
          <circle
            cx={x}
            cy={y}
            r={19}
            fill="none"
            className="stroke-fd-primary opacity-0 transition-opacity group-hover:opacity-100"
            strokeWidth={1.5}
          />
          <text
            x={x}
            y={y + 3.5}
            textAnchor="middle"
            className={`${ink[w.status]} pointer-events-none font-mono text-[10px] font-medium`}
          >
            {n}
          </text>
        </a>
      ))}
    </svg>
  );
}
