import Link from 'next/link';
import { AppIcon, apps, type Os, osOf, splitName } from '@/components/app-icon';
import { TerminalIcon, WindowIcon } from '@/components/icons';

// What runs, as icons: the supported apps (lib/apps.json) but the drivers, Windows' and Linux's apart, each
// linking to its card on the apps page.

const sides: { id: Os; label: string; Icon: typeof WindowIcon }[] = [
  { id: 'windows', label: 'Windows programs', Icon: WindowIcon },
  { id: 'linux', label: 'Linux programs', Icon: TerminalIcon },
];

export function AppIconGrid() {
  return (
    <div className="not-prose my-6 space-y-8 first:mt-0 last:mb-0">
      {sides.map((s) => {
        const list = apps.filter((a) => osOf(a) === s.id && a.category !== 'Drivers');
        return (
          <div key={s.id}>
            <p className="flex items-center gap-2 font-mono text-xs text-fd-muted-foreground">
              <s.Icon className="size-4" />
              {s.label}
              <span className="text-fd-foreground tabular-nums">{list.length}</span>
            </p>
            <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-x-2 gap-y-4">
              {list.map((a) => {
                const [name] = splitName(a.name);
                const q = new URLSearchParams(s.id === 'linux' ? { os: 'linux', q: name } : { q: name });
                return (
                  <li key={a.id}>
                    <Link
                      href={`/docs/apps/?${q}`}
                      title={`${a.name}${a.version ? ` ${a.version}` : ''}: ${a.summary}`}
                      className="group flex flex-col items-center gap-1.5 text-center"
                      data-card
                    >
                      <AppIcon app={a} className="size-14 transition-transform group-hover:-translate-y-0.5" />
                      <span className="line-clamp-2 text-xs leading-tight text-fd-muted-foreground group-hover:text-fd-foreground">
                        {name}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
