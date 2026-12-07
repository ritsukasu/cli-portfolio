import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';

import { PROFILE } from '@/lib/content';

const title = `${PROFILE.name} | ${PROFILE.role}`;
const description =
  'Ryan Valencia is a software developer in Bacolod City, Philippines, building web and mobile apps and the tools around them.';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
  title,
  description,
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  icons: { icon: '/favicon.svg' },
  openGraph: { title, description, type: 'website', locale: 'en_PH' },
  twitter: { card: 'summary', title, description },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="overflow-hidden font-sans">
        <div aria-hidden="true" className="scanlines" />
        {children}
      </body>
    </html>
  );
}
