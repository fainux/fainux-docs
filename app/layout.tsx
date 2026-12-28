import type { Metadata } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from 'next/font/google';
import { LogoDefs } from '@/components/logo';
import { Provider } from '@/components/provider';
import { appName, basePath } from '@/lib/shared';
import { site } from '@/lib/site-text';
import './global.css';

const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-sans' });
const serif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-plex-serif',
});
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fainux.org';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${appName}: ${site.tagline}`, template: `%s | ${appName}` },
  description: site.description,
  icons: { icon: `${basePath}/favicon.svg` },
  openGraph: {
    siteName: appName,
    title: `${appName}: ${site.tagline}`,
    description: site.description,
    images: [`${siteUrl}/og.png`],
  },
  twitter: { card: 'summary_large_image' },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <LogoDefs />
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
