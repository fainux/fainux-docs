'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { cn } from '@/lib/cn';

/** A button-like link with its keyboard key beside the label: pressing the key follows it. */
export function KeyLink({
  href,
  label,
  shortcut,
  primary = false,
  className,
}: {
  href: string;
  label: string;
  shortcut: string;
  primary?: boolean;
  className?: string;
}) {
  const router = useRouter();
  const external = href.startsWith('http');

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))) return;
      if (e.key.toLowerCase() !== shortcut.toLowerCase()) return;
      e.preventDefault();
      if (external) window.location.href = href;
      else router.push(href);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [href, shortcut, external, router]);

  const classes = cn(
    'inline-flex items-center gap-3 rounded-[4px] border px-3.5 py-2 font-mono text-sm transition-colors',
    primary
      ? 'border-[var(--key-border)] bg-[var(--key-bg)] text-fd-primary hover:brightness-[0.97] dark:hover:brightness-110'
      : 'bg-fd-card hover:bg-fd-accent',
    className,
  );
  const inner = (
    <>
      {label}
      <kbd className={cn('key', primary && 'border-[var(--key-border)] text-fd-primary')}>{shortcut}</kbd>
    </>
  );

  return external ? (
    <a href={href} className={classes}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
