import { ExternalLink } from 'lucide-react';
import ProjectGraphic from '@/components/ProjectGraphic';
import { Section } from '@/components/Section';
import { LIVE_DEMO, PROJECTS, UI } from '@/data/content';
import { useLang } from '@/i18n/LangContext';
import { cn } from '@/lib/utils';

/** 03 대표 작업 — six magazine-spread rows, then the Live Demo box. */
export default function Work() {
  const { t, tl, lang } = useLang();
  // Uppercase + wide tracking are Latin-only treatments; never applied to Korean strings.
  const latinCaps = lang === 'en' && 'uppercase tracking-[0.08em]';

  return (
    <Section id="work" num="03" title={UI.secWork} intro={UI.workIntro}>
      <div>
        {PROJECTS.map((project, i) => (
          <article
            key={project.id}
            className={cn(
              'grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-8 lg:gap-12 py-10 border-t border-border',
              i === PROJECTS.length - 1 && 'border-b',
            )}
            data-testid={`card-project-${i}`}
          >
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
                {project.eyebrow}
                {project.period && <span> · {project.period}</span>}
              </p>
              <h3 className="mt-2 text-xl md:text-2xl font-semibold leading-[1.3] break-keep">{t(project.title)}</h3>
              <p className="mt-1 text-sm text-muted-foreground break-keep">{t(project.subtitle)}</p>
              <ProjectGraphic kind={project.motif} className="mt-6" />
            </div>

            <div className="min-w-0">
              <p className="text-base leading-[1.7] break-keep">{t(project.desc)}</p>

              <div className="grid sm:grid-cols-2 gap-8 mt-6">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
                    {t(UI.workResults)}
                  </h4>
                  <ul role="list" className="mt-2 space-y-1.5 text-sm font-medium">
                    {tl(project.results).map((result, j) => (
                      <li key={j} className="flex gap-2 break-keep">
                        <span aria-hidden="true" className="shrink-0 text-muted-foreground">
                          —
                        </span>
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
                    {t(UI.workRoleStack)}
                  </h4>
                  <p className="mt-2 text-sm font-medium break-keep">{t(project.role)}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span key={tech} className="border border-border px-2 py-0.5 font-mono text-[11px]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {project.links && project.links.length > 0 && (
                <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span>
                    {t(UI.workRelated)} <span aria-hidden="true">→</span>
                  </span>
                  {project.links.map((link) =>
                    link.href.startsWith('#') ? (
                      <a
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1 underline decoration-border underline-offset-4 hover:text-primary hover:decoration-current transition-colors duration-150"
                      >
                        {t(link.label)}
                      </a>
                    ) : (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline decoration-border underline-offset-4 hover:text-primary hover:decoration-current transition-colors duration-150"
                      >
                        {t(link.label)}
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ),
                  )}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      <a
        href={LIVE_DEMO.href}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="link-demo-cta"
        aria-label={t(LIVE_DEMO.cta)}
        className="mt-12 block border border-border p-6 md:p-8 hover:bg-muted/60 transition-colors duration-150"
      >
        <p className={cn('font-mono text-xs text-muted-foreground', latinCaps)}>{t(LIVE_DEMO.eyebrow)}</p>
        <h3 className="mt-2 text-lg md:text-xl font-semibold break-keep">{t(LIVE_DEMO.title)}</h3>
        <p className="mt-2 text-sm text-muted-foreground leading-[1.7] break-keep">{t(LIVE_DEMO.body)}</p>
        <span className={cn('mt-4 inline-flex items-center gap-1.5 text-xs font-medium', latinCaps && 'font-mono', latinCaps)}>
          {t(LIVE_DEMO.cta)}
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </a>
    </Section>
  );
}
