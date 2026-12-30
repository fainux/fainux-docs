import { icons } from '@/components/icons';
import { cn } from '@/lib/cn';
import { site } from '@/lib/site-text';

// What runs, as a periodic table: one tile for each program, colored by where it comes from.

const tint = [
  'bg-blue-500/10 border-blue-500/35',
  'bg-orange-500/10 border-orange-500/35',
  'bg-teal-500/10 border-teal-500/35',
  'bg-pink-500/10 border-pink-500/35',
  'bg-violet-500/10 border-violet-500/35',
  'bg-amber-500/12 border-amber-500/40',
];
const swatch = ['bg-blue-500', 'bg-orange-500', 'bg-teal-500', 'bg-pink-500', 'bg-violet-500', 'bg-amber-500'];

/** "gedit · Mousepad (GTK 3)" is two programs: gedit, and Mousepad with a note. */
function programs(items: string[]) {
  return items.flatMap((item) =>
    item.split(' · ').map((part) => {
      const m = part.match(/^(.*?)\s*\((.*)\)$/);
      return m ? { name: m[1], note: m[2] } : { name: part, note: '' };
    }),
  );
}

/** Two letters for a tile, as an element's symbol. */
function symbol(name: string) {
  const letters = name.replace(/[^A-Za-z0-9+]/g, '');
  return letters.charAt(0).toUpperCase() + letters.charAt(1).toLowerCase();
}

export function AppTiles({ anchors }: { anchors?: string[] }) {
  let n = 0;
  const groups = site.appGroups.map((g, i) => ({ ...g, i, list: programs(g.items) }));
  return (
    <div className="not-prose my-6 first:mt-0 last:mb-0">
      <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-fd-muted-foreground">
        {groups.map((g) => {
          const Icon = icons[g.icon];
          const label = (
            <span className="inline-flex items-center gap-2">
              <span className={cn('size-2.5 rounded-[2px]', swatch[g.i])} />
              {Icon && <Icon className="size-3.5" />}
              {g.title}
              <span className="text-fd-foreground tabular-nums">{g.list.length}</span>
            </span>
          );
          return (
            <li key={g.title}>
              {anchors ? (
                <a href={`#${anchors[g.i]}`} className="underline-offset-4 hover:text-fd-foreground hover:underline">
                  {label}
                </a>
              ) : (
                label
              )}
            </li>
          );
        })}
      </ul>
      <ul className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(5.75rem,1fr))] gap-1.5">
        {groups.flatMap((g) =>
          g.list.map((p) => {
            n += 1;
            return (
              <li
                key={`${g.title}-${p.name}`}
                title={p.note ? `${p.name} (${p.note}) · ${g.title}` : `${p.name} · ${g.title}`}
                className={cn(
                  'group relative flex aspect-[1/1.05] flex-col justify-between border p-2 transition-transform hover:z-10 hover:-translate-y-0.5 hover:shadow-md',
                  tint[g.i],
                )}
              >
                <span className="font-mono text-[9.5px] leading-none text-fd-muted-foreground tabular-nums">{n}</span>
                <span className="font-serif text-[1.65rem] leading-none">{symbol(p.name)}</span>
                <span className="truncate font-mono text-[10px] leading-tight">
                  {p.name}
                  {p.note && <span className="block truncate text-fd-muted-foreground">{p.note}</span>}
                </span>
              </li>
            );
          }),
        )}
      </ul>
    </div>
  );
}

/** How many programs the tiles show. */
export function programCount() {
  return site.appGroups.reduce((s, g) => s + programs(g.items).length, 0);
}
