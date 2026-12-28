import '@/styles/globals.css';
import { Analytics } from '@vercel/analytics/next';
import { seo } from '@/constants/seo';
import { fonts } from '@/fonts';
import { cn } from '@/lib/classnames';
import type { Metadata } from 'next';
import type { PropsWithChildren } from 'react';

export const metadata: Metadata = {
  title: { default: seo.title, template: `%s | ${seo.title}` },
  description: seo.description,
  metadataBase: new URL(seo.baseUrl),
  // Next fills the Open Graph title and description from each page's own.
  openGraph: { type: 'website', locale: 'fr_FR', siteName: seo.title },
};

const Layout = ({ children }: PropsWithChildren) => {
  return (
    <html
      className={cn('font-mono', fonts)}
      data-scroll-behavior='smooth'
      lang='fr'
    >
      <body className='relative'>
        <div className='relative isolate container mx-auto flex min-h-svh flex-col'>
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
};

export default Layout;
