import { ExternalLink, Github, GraduationCap, Instagram, Mail, Phone } from 'lucide-react';
import { LINKS, PROFILE, UI } from '@/data/content';
import { useLang } from '@/i18n/LangContext';

const NAV = [
  { href: '#about', label: UI.navAbout },
  { href: '#experience', label: UI.navExperience },
  { href: '#work', label: UI.navWork },
  { href: '#publications', label: UI.navPublications },
  { href: '#awards', label: UI.navAwards },
  { href: '#contact', label: UI.navContact },
] as const;

const ICON_LINK = 'inline-flex p-1.5 hover:text-primary transition-colors duration-150';
const ICON = 'w-[18px] h-[18px]';

/** Fixed 56px header: wordmark · section anchors (lg+) · contact icons (md+) · Live Demo · KO/EN. */
export default function SiteHeader() {
  const { t, toggle, lang } = useLang();

  const contacts = (
          <ul role="list" className="hidden md:flex items-center gap-0.5">
            <li>
              <a
                href={LINKS.mailto}
                aria-label={t(UI.emailAria)}
                title={LINKS.email}
                className={ICON_LINK}
                data-testid="link-header-email"
              >
                <Mail className={ICON} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={LINKS.phoneHref}
                aria-label={t(UI.phoneAria)}
                title={LINKS.phone}
                className={ICON_LINK}
                data-testid="link-header-phone"
              >
                <Phone className={ICON} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(UI.githubAria)}
                title={LINKS.githubLabel}
                className={ICON_LINK}
                data-testid="link-header-github"
              >
                <Github className={ICON} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(UI.instagramAria)}
                title="Instagram"
                className={ICON_LINK}
                data-testid="link-header-instagram"
              >
                <Instagram className={ICON} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={LINKS.scholar}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(UI.scholarAria)}
                title="Google Scholar"
                className={ICON_LINK}
                data-testid="link-header-scholar"
              >
                <GraduationCap className={ICON} aria-hidden="true" />
              </a>
            </li>
          </ul>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-border bg-background/90 backdrop-blur">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:top-16 focus:left-4 focus:z-50 focus:border focus:border-border focus:bg-background focus:px-3 focus:py-1.5 focus:text-sm"
      >
        {t(UI.skipToContent)}
      </a>
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-full flex items-center justify-between gap-6">
        <a
          href="#top"
          className="font-display font-medium text-[15px] hover:text-primary transition-colors duration-150"
          data-testid="link-wordmark"
        >
          {PROFILE.latinName}
        </a>

        <nav aria-label={t(UI.navAriaLabel)} className="hidden lg:flex items-center gap-5">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-150"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {contacts}
          <a
            href={LINKS.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-border px-3 py-1.5 text-sm font-medium hover:text-primary transition-colors duration-150 inline-flex items-center gap-1.5"
            data-testid="link-header-demo"
          >
            {t(UI.headerDemo)}
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            aria-label={`${t(UI.langToggleLabel)} · ${t(UI.langToggleAria)}`}
            lang={lang === 'ko' ? 'en' : 'ko'}
            onClick={toggle}
            className="font-mono text-xs border border-border px-2.5 py-1.5 hover:text-primary transition-colors duration-150"
            data-testid="button-lang-toggle"
          >
            {t(UI.langToggleLabel)}
          </button>
        </div>
      </div>
    </header>
  );
}
