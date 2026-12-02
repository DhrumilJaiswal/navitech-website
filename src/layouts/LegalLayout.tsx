import type { ReactNode } from 'react';
import { PageHero } from '../sections/PageSections';
import { DraftBanner } from '../sections/Registration';
import type { PageMeta } from '../types';

/** Small hero, "Draft for review" banner and readable prose column for the legal pages. */
export function LegalLayout({ meta, title, children }: { meta: PageMeta; title: string; children: ReactNode }) {
  return (
    <>
      <PageHero meta={meta} title={title} variant="sm" />
      <section className="section section-tight">
        <div className="container prose">
          <DraftBanner />
          {children}
        </div>
      </section>
    </>
  );
}
