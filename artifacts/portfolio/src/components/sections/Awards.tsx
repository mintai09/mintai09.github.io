import { ExternalLink } from 'lucide-react';
import { Row } from '@/components/Row';
import { Section } from '@/components/Section';
import { AWARDS, PRESS, UI } from '@/data/content';
import { useLang } from '@/i18n/LangContext';
import { cn } from '@/lib/utils';

/** 05 수상과 기록 — six award rows (stretched-link pattern), then the press list. */
export default function Awards() {
  const { t, fmt } = useLang();

  // Pending awards stay hidden in production until the owner confirms them.
  const visible = AWARDS.filter((a) => !a.pending || import.meta.env.DEV);
  const count = AWARDS.filter((a) => !a.pending).length;

  const aside = (
    <p className="mt-3 text-xs text-muted-foreground">{fmt(UI.awardsCount, { n: count })}</p>
  );

  return (
    <Section id="awards" num="07" title={UI.secAwards} aside={aside}>
      <ol role="list">
        {visible.map((award, i) => {
          const linkLabel = (
            <>
              {t(award.hrefLabel)}
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </>
          );
          return (
            <li
              key={award.id}
              id={`awards-${award.id}`}
              className={cn(
                'relative scroll-mt-20 grid grid-cols-[3.5rem_1fr] md:grid-cols-[4.5rem_1fr_auto] gap-x-4 md:gap-x-6 py-4 md:py-5 border-t border-border hover:bg-muted/60 transition-colors duration-150 -mx-2 px-2',
                i === visible.length - 1 && 'border-b',
              )}
              data-testid={`row-award-${i}`}
            >
              <span className="font-mono text-xs text-muted-foreground tabular-nums pt-1">{award.year}</span>

              <div className="min-w-0">
                <p className="text-base md:text-lg leading-[1.4] break-keep">
                  <a
                    href={award.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="after:absolute after:inset-0"
                    data-testid={`link-award-${i}`}
                  >
                    <span className="font-semibold text-primary">{t(award.tier)}</span>
                    <span className="text-muted-foreground" aria-hidden="true">
                      {' · '}
                    </span>
                    <span className="font-medium">{t(award.event)}</span>
                    <span className="sr-only"> — {t(award.hrefLabel)}</span>
                  </a>
                  {award.pending && <span className="text-muted-foreground"> {t(UI.awardsPending)}</span>}
                </p>
                {award.detail && (
                  <p className="mt-1 text-[0.9375rem] text-muted-foreground leading-[1.7] break-keep">{t(award.detail)}</p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">
                  {t(award.org)} · {t(award.date)}
                  {award.extra && (
                    <>
                      {' · '}
                      <a
                        href={award.extra.href}
                        {...(award.extra.href.startsWith('#') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                        className="relative z-10 hover:text-primary underline underline-offset-4 transition-colors duration-150"
                        data-testid={`link-award-extra-${i}`}
                      >
                        {t(award.extra.label)}
                      </a>
                    </>
                  )}
                </p>
                <p className="md:hidden mt-1 text-xs text-muted-foreground" aria-hidden="true">
                  <span className="inline-flex items-center gap-1">{linkLabel}</span>
                </p>
              </div>

              <span className="hidden md:inline-flex self-center text-xs text-muted-foreground items-center gap-1" aria-hidden="true">
                {linkLabel}
              </span>
            </li>
          );
        })}
      </ol>

      <h3 className="mt-12 text-lg font-semibold">{t(UI.pressHeading)}</h3>
      <div className="mt-4">
        {PRESS.map((item, i) => (
          <Row
            key={item.href}
            href={item.href}
            testId={`link-highlight-${i}`}
            left={item.date}
            right={
              <>
                {t(item.hrefLabel)}
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </>
            }
            className={cn(i === PRESS.length - 1 && 'border-b')}
          >
            <p className="font-medium break-keep">{t(item.label)}</p>
            <p className="mt-1 text-sm text-muted-foreground leading-[1.7] break-keep">{t(item.desc)}</p>
          </Row>
        ))}
      </div>
    </Section>
  );
}
