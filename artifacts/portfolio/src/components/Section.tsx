import React from 'react';
import type { L } from '@/data/content';
import { useLang } from '@/i18n/LangContext';

type SectionProps = {
  /** Anchor id, e.g. "about". */
  id: string;
  /** Mono section number, e.g. "01". */
  num: string;
  title: L;
  /** One-line intro under the h2 — a bilingual string or a custom node. */
  intro?: L | React.ReactNode;
  /** Extra content in the label column (summary lines, counts). */
  aside?: React.ReactNode;
  children: React.ReactNode;
};

function isL(value: unknown): value is L {
  return (
    typeof value === 'object' &&
    value !== null &&
    !React.isValidElement(value) &&
    'ko' in value &&
    'en' in value
  );
}

/**
 * Standard shell for sections 01–05: sticky label column (number + h2 + intro + aside)
 * and a content column. Hero and footer use their own shells.
 */
export function Section({ id, num, title, intro, aside, children }: SectionProps) {
  const { t } = useLang();
  return (
    <section id={id} className="scroll-mt-20 py-16 md:py-24 border-b border-border">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid lg:grid-cols-[13rem_1fr] gap-x-12 gap-y-8">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-xs text-muted-foreground">{num}</p>
          <h2 className="mt-1 text-[1.75rem] md:text-[2rem] font-bold tracking-[-0.02em] leading-[1.2] break-keep">
            {t(title)}
          </h2>
          {intro != null &&
            (isL(intro) ? (
              <p className="mt-3 text-sm text-muted-foreground break-keep">{t(intro)}</p>
            ) : (
              intro
            ))}
          {aside}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export default Section;
