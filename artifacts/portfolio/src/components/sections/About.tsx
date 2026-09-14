import React from 'react';
import { Section } from '@/components/Section';
import { FIELDS, PHILOSOPHY, STACK_GROUPS, UI } from '@/data/content';
import { useLang } from '@/i18n/LangContext';
import { cn } from '@/lib/utils';

/** Render "\n" in a bilingual string as line breaks. */
function withBreaks(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => (
    <React.Fragment key={i}>
      {line}
      {i < lines.length - 1 && <br />}
    </React.Fragment>
  ));
}

/** 01 연구 철학 — quote, statement, approach quote, two pillars, four fields, stack chips. */
export default function About() {
  const { t, tl } = useLang();

  return (
    <Section id="about" num="01" title={UI.secAbout}>
      <blockquote className="border-l-2 border-foreground pl-5 text-2xl md:text-[1.875rem] font-semibold leading-[1.4] break-keep">
        {withBreaks(t(PHILOSOPHY.quote))}
      </blockquote>
      <p className="mt-6 text-base md:text-lg text-muted-foreground leading-[1.7] max-w-[44rem] break-keep">
        {t(PHILOSOPHY.statement)}
      </p>

      <p className="mt-12 text-xl md:text-2xl font-medium max-w-[44rem] break-keep">
        {t(PHILOSOPHY.approachQuote)}
      </p>
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        {PHILOSOPHY.pillars.map((pillar) => (
          <div key={pillar.title} className="border-t border-border pt-5">
            <h3 className="text-base font-semibold">{pillar.title}</h3>
            <p className="mt-2 text-base text-muted-foreground leading-[1.7] break-keep">
              {t(pillar.body)}
            </p>
          </div>
        ))}
      </div>

      <h3 className="mt-14 text-lg font-semibold">{t(UI.aboutFieldsHeading)}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{t(UI.aboutFieldsIntro)}</p>
      <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FIELDS.map((f, i) => (
          <div key={i} className="border border-border p-5" data-testid={`card-field-${i}`}>
            <h4 className="text-base font-semibold break-keep">{t(f.field)}</h4>
            <ul role="list" className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {tl(f.apps).map((app, j) => (
                <li key={j} className="flex gap-2 break-keep">
                  <span aria-hidden="true" className="shrink-0">
                    —
                  </span>
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="mt-14 text-lg font-semibold">{t(UI.aboutStackHeading)}</h3>
      <div className="mt-4">
        {STACK_GROUPS.map((group, i) => (
          <div
            key={i}
            className={cn(
              'grid md:grid-cols-[9rem_1fr] gap-x-6 gap-y-2 py-3 border-t border-border',
              i === STACK_GROUPS.length - 1 && 'border-b',
            )}
          >
            <span className="text-xs text-muted-foreground pt-1">{t(group.label)}</span>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span key={item} className="inline-block border border-border px-2 py-0.5 font-mono text-[11px]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
