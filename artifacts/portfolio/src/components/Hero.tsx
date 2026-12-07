import React from 'react';
import { ExternalLink, Github, Globe, GraduationCap, Instagram, Mail } from 'lucide-react';
import profileImg from '@/assets/profile.jpg';
import { KEYWORDS, LINKS, METRICS, PROFILE, UI } from '@/data/content';
import { useLang } from '@/i18n/LangContext';

/** Delay index (0..4) for the one-shot `.hero-rise` load animation; CSS multiplies `--i` by 60ms. */
const rise = (i: number): React.CSSProperties => ({ '--i': i } as React.CSSProperties);

const H1 = 'mt-3 text-[clamp(2.5rem,5.5vw,4.5rem)] tracking-[-0.03em] leading-[1.05]';
const CONTACT = 'inline-flex items-center gap-1.5 hover:text-primary transition-colors duration-150';
const CONTACT_ICON = 'w-4 h-4 shrink-0';

/**
 * Masthead: kicker → name → deck → keyword byline → two buttons → metrics strip,
 * with the framed portrait on the right (first, as a 112px square, on mobile).
 * Closes with the page's first 2px rule.
 */
export default function Hero() {
  const { t, lang } = useLang();

  return (
    <section id="top" className="scroll-mt-20 pt-28 pb-14 md:pt-36 md:pb-20 border-b-2 border-foreground">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 min-w-0">
          <div className="hero-rise" style={rise(0)}>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">{t(PROFILE.kicker)}</p>
            <ul role="list" className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
              <li>
                <a href={LINKS.mailto} className={CONTACT} data-testid="link-hero-contact-email">
                  <Mail className={CONTACT_ICON} aria-hidden="true" />
                  {LINKS.email}
                </a>
              </li>
              <li>
                <a
                  href={LINKS.projectv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={CONTACT}
                  data-testid="link-hero-contact-projectv"
                >
                  <Globe className={CONTACT_ICON} aria-hidden="true" />
                  {LINKS.projectvLabel}
                </a>
              </li>
              <li>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={CONTACT}
                  data-testid="link-hero-contact-github"
                >
                  <Github className={CONTACT_ICON} aria-hidden="true" />
                  {LINKS.githubLabel}
                </a>
              </li>
              <li>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={CONTACT}
                  data-testid="link-hero-contact-instagram"
                >
                  <Instagram className={CONTACT_ICON} aria-hidden="true" />
                  {t(UI.contactInstagram)}
                </a>
              </li>
              <li>
                <a
                  href={LINKS.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={CONTACT}
                  data-testid="link-hero-contact-scholar"
                >
                  <GraduationCap className={CONTACT_ICON} aria-hidden="true" />
                  {t(UI.contactScholar)}
                </a>
              </li>
            </ul>
          </div>

          <div className="hero-rise mt-6" style={rise(1)}>
            {lang === 'ko' ? (
              <>
                <h1 className={`${H1} font-bold`} lang="ko" data-testid="text-hero-name">
                  {PROFILE.name.ko}
                </h1>
                <p className="font-display font-medium text-2xl md:text-3xl text-muted-foreground" lang="en">
                  {PROFILE.latinName}
                </p>
              </>
            ) : (
              <>
                <h1 className={`${H1} font-display font-semibold`} lang="en" data-testid="text-hero-name">
                  {PROFILE.latinName}
                </h1>
                <p className="font-medium text-2xl md:text-3xl text-muted-foreground" lang="ko">
                  {PROFILE.name.ko}
                </p>
              </>
            )}
          </div>

          <div className="hero-rise" style={rise(2)}>
            <p className="mt-6 text-xl md:text-2xl font-medium leading-[1.5] max-w-2xl break-keep">
              {t(PROFILE.tagline.before)}
              <strong className="font-semibold">{t(PROFILE.tagline.em)}</strong>
              {t(PROFILE.tagline.after)}
            </p>
            <p className="mt-4 font-mono text-xs text-muted-foreground">{KEYWORDS.join(' · ')}</p>
          </div>

          <div className="hero-rise" style={rise(3)}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={LINKS.mailto}
                className="inline-flex items-center bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium transition-colors duration-150"
                data-testid="link-hero-email"
              >
                {t(UI.heroEmail)}
              </a>
              <a
                href={LINKS.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-border px-5 py-2.5 text-sm font-medium hover:text-primary transition-colors duration-150"
                data-testid="link-hero-demo"
              >
                {t(UI.heroDemo)}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-6">
              {METRICS.map((m, i) => (
                <div key={i} data-testid={`metric-${i}`}>
                  <p className="font-display font-semibold text-[2.5rem] md:text-5xl tabular-nums leading-none">{m.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{t(m.label)}</p>
                  {m.sub && <p className="text-xs text-muted-foreground">{t(m.sub)}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <figure
          className="hero-rise order-first lg:order-none lg:col-span-4 lg:w-full lg:max-w-[280px] lg:justify-self-end"
          style={rise(4)}
        >
          <img
            src={profileImg}
            alt={t(PROFILE.photoAlt)}
            className="w-28 h-28 lg:w-full lg:h-auto lg:max-w-[280px] object-cover aspect-square lg:aspect-[4/5] border border-border bg-muted"
            data-testid="img-profile"
          />
          <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            {PROFILE.photoCaption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
