import { Github, Globe, GraduationCap, Instagram, Mail, MonitorPlay } from 'lucide-react';
import { LINKS, PROFILE, UI } from '@/data/content';
import { useLang } from '@/i18n/LangContext';

const LINK_CLASS = 'inline-flex items-center gap-2 hover:text-primary transition-colors duration-150';
const ICON_CLASS = 'w-[18px] h-[18px] shrink-0';

/** 06 연락 — footer with the closing 2px rule, six contact links and the colophon. */
export default function Contact() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="scroll-mt-20 border-t-2 border-foreground py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid lg:grid-cols-[13rem_1fr] gap-x-12 gap-y-8">
        <div className="lg:self-start">
          <p className="font-mono text-xs text-muted-foreground">08</p>
          <h2 className="mt-1 text-[1.75rem] md:text-[2rem] font-bold tracking-[-0.02em] leading-[1.2] break-keep">
            {t(UI.secContact)}
          </h2>
        </div>

        <div className="min-w-0">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <p className="font-display font-medium text-[1.75rem] md:text-[2rem] leading-[1.15]">{t(UI.contactLine)}</p>
              <p className="mt-4 text-sm text-muted-foreground leading-[1.7] break-keep">{t(UI.contactIntro)}</p>
            </div>

            <ul role="list" className="space-y-2 text-base">
              <li>
                <a href={LINKS.mailto} className={LINK_CLASS} data-testid="link-contact-email">
                  <Mail className={ICON_CLASS} aria-hidden="true" />
                  {LINKS.email}
                </a>
              </li>
              <li>
                <a
                  href={LINKS.projectv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                  data-testid="link-contact-projectv"
                >
                  <Globe className={ICON_CLASS} aria-hidden="true" />
                  {LINKS.projectvLabel}
                </a>
              </li>
              <li>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                  data-testid="link-contact-github"
                >
                  <Github className={ICON_CLASS} aria-hidden="true" />
                  {LINKS.githubLabel}
                </a>
              </li>
              <li>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                  data-testid="link-contact-instagram"
                >
                  <Instagram className={ICON_CLASS} aria-hidden="true" />
                  {t(UI.contactInstagram)}
                </a>
              </li>
              <li>
                <a
                  href={LINKS.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                  data-testid="link-contact-demo"
                >
                  <MonitorPlay className={ICON_CLASS} aria-hidden="true" />
                  {t(UI.contactDemo)}
                </a>
              </li>
              <li>
                <a
                  href={LINKS.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                  data-testid="link-contact-scholar"
                >
                  <GraduationCap className={ICON_CLASS} aria-hidden="true" />
                  {t(UI.contactScholar)}
                </a>
              </li>
            </ul>
          </div>

          <p className="mt-10 pt-6 border-t border-border text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
            <span>
              © {year} {PROFILE.latinName}
            </span>
            <span>{t(UI.footerRole)}</span>
            <span>{t(UI.footerBuilt)}</span>
            <span>{t(UI.footerUpdated)}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
