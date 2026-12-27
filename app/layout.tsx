import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { Provider } from '@/components/provider';
import { appName, basePath } from '@/lib/shared';
import { site } from '@/lib/site-text';
import './global.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-inter' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hsluoyz.github.io/fainux-docs';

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
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
