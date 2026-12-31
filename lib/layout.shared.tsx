import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { Logo } from '@/components/logo';
import { appName, projectUrl } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <Logo className="size-6" />
          <span className="font-semibold tracking-tight">{appName}</span>
        </>
      ),
    },
    githubUrl: projectUrl,
    links: [
      { text: 'Docs', url: '/docs', active: 'nested-url', on: 'nav' },
      { text: 'What runs', url: '/docs/programs', on: 'nav' },
      { text: 'Apps', url: '/docs/apps', on: 'nav' },
      { text: 'AI agents', url: '/docs/ai-agents', on: 'nav' },
      { text: 'Conformance', url: '/docs/conformance', on: 'nav' },
      { text: 'Wishlist', url: '/wishlist', on: 'nav' },
    ],
  };
}
