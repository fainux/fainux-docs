import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';

// The notebook layout: a bar across the top with the search in it, and the sidebar under it.
export default function Layout({ children }: LayoutProps<'/docs'>) {
  const base = baseOptions();
  return (
    <DocsLayout tree={source.getPageTree()} {...base} nav={{ ...base.nav, mode: 'top' }}>
      {children}
    </DocsLayout>
  );
}
