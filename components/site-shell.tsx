import { SiteNav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { LocalBusinessSchema } from '@/components/local-business-schema';
import type { ReactNode } from 'react';

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <LocalBusinessSchema />
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
