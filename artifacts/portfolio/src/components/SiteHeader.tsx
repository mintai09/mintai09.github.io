import { ExternalLink, Github, Mail } from 'lucide-react';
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

/** Fixed 56px header: wordmark · section anchors (md+) · Live Demo · KO/EN · mail · GitHub. */
export default function SiteHeader() {
  const { t, toggle, lang } = useLang();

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

        <nav aria-label={t(UI.navAriaLabel)} className="hidden md:flex items-center gap-6">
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
          <a
            href={LINKS.mailto}
            aria-label={t(UI.emailAria)}
            className="hidden sm:inline-flex p-1.5 hover:text-primary transition-colors duration-150"
            data-testid="link-header-email"
          >
            <Mail className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(UI.githubAria)}
            className="hidden sm:inline-flex p-1.5 hover:text-primary transition-colors duration-150"
            data-testid="link-header-github"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
