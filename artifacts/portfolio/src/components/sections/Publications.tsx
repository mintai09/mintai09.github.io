import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { Section } from '@/components/Section';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { LINKS, PAPERS_DOMESTIC, PAPERS_SCI, UI, type DomesticKind, type DomesticPaper } from '@/data/content';
import { useLang } from '@/i18n/LangContext';
import { cn } from '@/lib/utils';

const VISIBLE_DOMESTIC = 3;

const KIND_LABEL: Record<DomesticKind, (typeof UI)[keyof typeof UI]> = {
  KCI: UI.pubsKindKCI,
  conference: UI.pubsKindConference,
  thesis: UI.pubsKindThesis,
};

/** Year range "oldest–newest" for a newest-first slice. */
function yearRange(papers: readonly DomesticPaper[]): string {
  if (papers.length === 0) return '';
  const newest = papers[0].year;
  const oldest = papers[papers.length - 1].year;
  return oldest === newest ? newest : `${oldest}–${newest}`;
}

function DomesticRow({ paper, index, last }: { paper: DomesticPaper; index: number; last: boolean }) {
  const { t, lang } = useLang();
  const title = lang === 'en' ? paper.titleEn : paper.title;
  const titleClass = 'text-[0.9375rem] font-medium leading-[1.45] break-keep';

  return (
    <div
      className={cn('grid grid-cols-[3.5rem_1fr] gap-x-4 py-4 md:py-5 border-t border-border -mx-2 px-2', last && 'border-b')}
      data-testid={`domestic-paper-${index}`}
    >
      <span className="font-mono text-xs text-muted-foreground tabular-nums pt-1">{paper.year}</span>
      <div className="min-w-0">
        <div>
          <span className="inline-flex border border-border px-1.5 py-0.5 font-mono text-[11px] mr-2 align-middle">
            {t(KIND_LABEL[paper.kind])}
          </span>
          {paper.link ? (
            <a
              href={paper.link}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(titleClass, 'underline decoration-border underline-offset-4 hover:text-primary hover:decoration-current transition-colors duration-150')}
              data-testid={`link-domestic-paper-${index}`}
            >
              {title}
            </a>
          ) : (
            <span className={titleClass}>{title}</span>
          )}
        </div>
        {lang === 'en' && (
          <p className="mt-0.5 text-xs text-muted-foreground" lang="ko">
            {paper.title}
          </p>
        )}
        <p className="mt-1 text-xs text-muted-foreground flex flex-wrap gap-x-2">
          <span>{t(paper.venue)}</span>
          <span aria-hidden="true">·</span>
          <span>{t(paper.category)}</span>
          {paper.first && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-primary font-medium">{t(UI.pubsFirstAuthor)}</span>
            </>
          )}
          {paper.award && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-primary font-medium">{t(paper.award)}</span>
            </>
          )}
        </p>
        <p className="mt-1 text-[0.9375rem] text-muted-foreground leading-[1.7] break-keep">{t(paper.summary)}</p>
      </div>
    </div>
  );
}

/** 04 논문 — SCI(E) rows, then domestic papers with the older ones collapsed. */
export default function Publications() {
  const { t, fmt } = useLang();
  const [open, setOpen] = useState(false);

  const sciFirst = PAPERS_SCI.filter((p) => p.role === 'first').length;
  const kci = PAPERS_DOMESTIC.filter((p) => p.kind === 'KCI').length;
  const conf = PAPERS_DOMESTIC.filter((p) => p.kind === 'conference').length;
  const thesis = PAPERS_DOMESTIC.filter((p) => p.kind === 'thesis').length;

  const recent = PAPERS_DOMESTIC.slice(0, VISIBLE_DOMESTIC);
  const rest = PAPERS_DOMESTIC.slice(VISIBLE_DOMESTIC);

  const aside = (
    <p className="mt-3 text-xs text-muted-foreground leading-[1.8]">
      {fmt(UI.pubsSummarySci, { n: PAPERS_SCI.length, f: sciFirst })}
      <br />
      {fmt(UI.pubsSummaryDomestic, { n: PAPERS_DOMESTIC.length, k: kci, c: conf, t: thesis })}
      <br />
      <a
        href={LINKS.scholar}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4 hover:text-primary transition-colors duration-150"
        data-testid="link-highlight-3"
      >
        {t(UI.pubsScholar)} <span aria-hidden="true">↗</span>
      </a>
    </p>
  );

  return (
    <Section id="publications" num="06" title={UI.secPublications} aside={aside}>
      {/* Block A — SCI(E) */}
      <h3 className="text-lg font-semibold">
        {t(UI.pubsSciHeading)}
        <span className="ml-2 font-mono text-xs font-normal text-muted-foreground align-middle">
          {fmt(UI.pubsCountSuffix, { n: PAPERS_SCI.length })}
        </span>
      </h3>
      <div className="mt-4">
        {PAPERS_SCI.map((paper, i) => (
          <a
            key={paper.doi}
            href={paper.doi}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`link-sci-paper-${i}`}
            aria-label={paper.title}
            className={cn(
              'grid grid-cols-1 md:grid-cols-[6.5rem_1fr] gap-x-6 gap-y-2 py-4 md:py-5 border-t border-border hover:bg-muted/60 transition-colors duration-150 -mx-2 px-2',
              i === PAPERS_SCI.length - 1 && 'border-b',
            )}
          >
            <div>
              <span className="inline-flex border border-border px-2 py-0.5 font-mono text-[11px]">{paper.journal}</span>
              <span className="block mt-1.5 font-mono text-xs text-muted-foreground">{paper.year}</span>
            </div>
            <div className="min-w-0">
              <p className="text-[1.0625rem] md:text-lg font-semibold leading-[1.35]" lang="en">
                {paper.title}
              </p>
              <p className="mt-1.5 text-[0.9375rem] text-muted-foreground leading-[1.7] break-keep">{t(paper.summary)}</p>
              <p className="mt-2 text-xs text-muted-foreground flex flex-wrap gap-x-3">
                <span>{t(paper.category)}</span>
                {paper.role === 'first' ? (
                  <span className="text-primary font-medium">{t(UI.pubsFirstAuthor)}</span>
                ) : (
                  <span>{t(UI.pubsCoAuthor)}</span>
                )}
                <span className="ml-auto inline-flex items-center gap-1 font-mono">
                  {t(UI.pubsDoi)}
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </span>
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* Block B — domestic */}
      <h3 className="mt-14 text-lg font-semibold">
        {t(UI.pubsDomesticHeading)}
        <span className="ml-2 font-mono text-xs font-normal text-muted-foreground align-middle">
          {fmt(UI.pubsCountSuffix, { n: PAPERS_DOMESTIC.length })}
        </span>
      </h3>
      <div className="mt-4">
        {recent.map((paper, i) => (
          <DomesticRow key={i} paper={paper} index={i} last={rest.length === 0 && i === recent.length - 1} />
        ))}

        {rest.length > 0 && (
          <Collapsible open={open} onOpenChange={setOpen}>
            <CollapsibleContent className="overflow-hidden data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up">
              {rest.map((paper, j) => (
                <DomesticRow key={j} paper={paper} index={VISIBLE_DOMESTIC + j} last={false} />
              ))}
            </CollapsibleContent>
            <CollapsibleTrigger
              data-testid="button-domestic-papers"
              className="w-full flex items-center justify-between py-3 border-t border-b border-border text-sm font-medium hover:text-primary transition-colors duration-150 -mx-2 px-2 box-content"
            >
              <span>{open ? t(UI.pubsLess) : fmt(UI.pubsMore, { n: rest.length, range: yearRange(rest) })}</span>
              <ChevronDown
                className="w-4 h-4 transition-transform duration-200 data-[state=open]:rotate-180"
                data-state={open ? 'open' : 'closed'}
                aria-hidden="true"
              />
            </CollapsibleTrigger>
          </Collapsible>
        )}
      </div>
    </Section>
  );
}
