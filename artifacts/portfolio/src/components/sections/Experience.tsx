import { Section } from '@/components/Section';
import { EXPERIENCE, NATIONAL_PROJECTS, UI } from '@/data/content';
import { useLang } from '@/i18n/LangContext';
import { cn } from '@/lib/utils';

/** 02 이력 — roles, then the national R&D project list. */
export default function Experience() {
  const { t } = useLang();

  return (
    <Section id="experience" num="02" title={UI.secExperience}>
      <div>
        {EXPERIENCE.map((exp, i) => (
          <div
            key={i}
            className={cn(
              'grid md:grid-cols-[9rem_1fr] gap-x-8 py-4 md:py-5 border-t border-border',
              i === EXPERIENCE.length - 1 && 'border-b',
            )}
            data-testid={`row-experience-${i}`}
          >
            <span className="font-mono text-xs text-muted-foreground tabular-nums pt-1">{exp.period}</span>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold">
                {t(exp.role)}
                <span className="font-normal text-muted-foreground"> · {t(exp.org)}</span>
              </h3>
              <p className="mt-1.5 text-base text-muted-foreground leading-[1.7] break-keep">
                {t(exp.desc)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-14 text-lg font-semibold">{t(UI.nationalHeading)}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{t(UI.nationalIntro)}</p>
      <div className="mt-5">
        {NATIONAL_PROJECTS.map((np, i) => (
          <div
            key={i}
            className={cn(
              'grid grid-cols-[3rem_1fr] gap-x-4 py-4 md:py-5 border-t border-border',
              i === NATIONAL_PROJECTS.length - 1 && 'border-b',
            )}
            data-testid={`row-national-project-${i}`}
          >
            <span className="font-mono text-xs text-muted-foreground tabular-nums pt-1">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <p className="font-medium break-keep">{t(np.title)}</p>
              <p className="mt-1 text-sm text-muted-foreground leading-[1.7] break-keep">{t(np.desc)}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
