import { ExternalLink } from 'lucide-react';
import { Section } from '@/components/Section';
import { LINKS, PV, PV_CAST, PV_FLOW, PV_MILESTONES, PV_PRODUCTS, UI } from '@/data/content';
import { useLang } from '@/i18n/LangContext';
import { cn } from '@/lib/utils';

const LINK =
  'inline-flex items-center gap-1 underline decoration-border underline-offset-4 hover:text-primary hover:decoration-current transition-colors duration-150';

/** 03 Project V — studio intro, product rows, marketing flow with the cast, milestones. */
export default function ProjectV() {
  const { t } = useLang();

  return (
    <Section id="projectv" num="03" title={UI.secProjectV} intro={UI.pvIntro}>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8 lg:gap-10 items-start">
        <div className="min-w-0">
          <p className="text-lg md:text-xl font-medium leading-[1.6] break-keep">{t(PV.lead)}</p>
          <p className="mt-4 text-base text-muted-foreground leading-[1.7] break-keep">{t(PV.body)}</p>
          <a
            href={LINKS.projectv}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 border border-border px-4 py-2 text-sm font-medium hover:text-primary transition-colors duration-150"
            data-testid="link-projectv-site"
          >
            {t(UI.pvVisit)}
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
        <figure className="min-w-0">
          <img
            src={PV.siteShot}
            alt={t(UI.pvSiteAlt)}
            loading="lazy"
            decoding="async"
            className="w-full aspect-[16/10] object-cover object-top border border-border bg-muted"
          />
          <figcaption className="mt-2 text-xs text-muted-foreground">{t(UI.pvSiteCaption)}</figcaption>
        </figure>
      </div>

      <h3 className="mt-14 text-lg font-semibold">{t(UI.pvProductsHeading)}</h3>
      <ul role="list" className="mt-5">
        {PV_PRODUCTS.map((p, i) => (
          <li
            key={p.href ?? i}
            className={cn(
              'grid md:grid-cols-[9rem_1fr] gap-x-8 gap-y-1 py-4 md:py-5 border-t border-border',
              i === PV_PRODUCTS.length - 1 && 'border-b',
            )}
            data-testid={`row-pv-product-${i}`}
          >
            <p className="font-semibold break-keep">{t(p.name)}</p>
            <div className="min-w-0">
              <p className="text-base text-muted-foreground leading-[1.7] break-keep">{t(p.desc)}</p>
              <p className="mt-1.5 text-xs text-muted-foreground">
                <span className="font-semibold text-primary">{t(p.status)}</span>
                {p.href && (
                  <>
                    {' · '}
                    {p.href.startsWith('#') ? (
                      <a href={p.href} className={LINK}>
                        {t(UI.navAwards)}
                      </a>
                    ) : (
                      <a href={p.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                        {p.href.replace(/^https:\/\//, '').replace(/\/$/, '')}
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mt-14 text-lg font-semibold">{t(UI.pvFlowHeading)}</h3>
      <p className="mt-1 text-sm text-muted-foreground break-keep">{t(UI.pvFlowIntro)}</p>
      <ol role="list" className="mt-5 grid md:grid-cols-3 gap-px bg-border border border-border">
        {PV_FLOW.map((step, i) => (
          <li key={i} className="bg-background p-5">
            <p className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</p>
            <p className="mt-1 font-semibold">{t(step.title)}</p>
            <p className="mt-2 text-sm text-muted-foreground leading-[1.7] break-keep">{t(step.body)}</p>
          </li>
        ))}
      </ol>
      <figure className="mt-6">
        <ul role="list" className="grid grid-cols-4 lg:grid-cols-8 gap-2">
          {PV_CAST.map((still) => (
            <li key={still.src}>
              <img
                src={still.src}
                alt={t(still.alt)}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/5] object-cover object-top border border-border bg-muted"
              />
            </li>
          ))}
        </ul>
        <figcaption className="mt-2 text-xs text-muted-foreground break-keep">{t(UI.pvCastCaption)}</figcaption>
      </figure>

      <h3 className="mt-14 text-lg font-semibold">{t(UI.pvMilestonesHeading)}</h3>
      <ol role="list" className="mt-5">
        {PV_MILESTONES.map((m, i) => (
          <li
            key={i}
            className={cn(
              'grid grid-cols-[4.5rem_1fr] gap-x-4 md:gap-x-6 py-3.5 border-t border-border',
              i === PV_MILESTONES.length - 1 && 'border-b',
            )}
          >
            <span className="font-mono text-xs text-muted-foreground tabular-nums pt-1">{m.date}</span>
            <p className="text-[0.9375rem] leading-[1.7] break-keep">{t(m.text)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
