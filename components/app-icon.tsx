import { ChipIcon } from '@/components/icons';
import data from '@/lib/apps.json';
import { cn } from '@/lib/cn';
import { basePath } from '@/lib/shared';

// The supported apps (lib/apps.json) and their icons (public/apps/), for the apps page, What runs and the home page.

export type Os = 'windows' | 'linux';

export interface App {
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

export const apps = data.apps as App[];
export const osOf = (a: App): Os => (a.platforms.includes('linux') ? 'linux' : 'windows');

/** "Redis (redis:7-alpine)": the name, and what is in brackets. */
export function splitName(name: string) {
  const m = name.match(/^(.*?)\s*\((.*)\)$/);
  return m ? [m[1], m[2]] : [name, ''];
}

/** A program's icon on a white rounded tile; a chip for one that has none yet. */
export function AppIcon({ app, className }: { app: App; className?: string }) {
  const box = 'flex size-12 shrink-0 items-center justify-center rounded-xl border shadow-sm';
  if (!app.icon) {
    return (
      <span className={cn(box, 'bg-zinc-700 text-zinc-100 dark:bg-zinc-800', className)}>
        <ChipIcon className="size-6" />
      </span>
    );
  }
  return (
    <span className={cn(box, 'bg-white p-1.5', className)}>
      <img src={`${basePath}/apps/${app.icon}`} alt="" width={36} height={36} loading="lazy" className="size-full" />
    </span>
  );
}
