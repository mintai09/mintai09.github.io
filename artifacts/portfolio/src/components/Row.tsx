import React from 'react';
import { cn } from '@/lib/utils';

type RowProps = {
  /** Left slot — year / date, rendered in mono. */
  left: React.ReactNode;
  /** Body — title + meta lines. */
  children: React.ReactNode;
  /** Right slot — link label (+ icon). Shown beside the body from md up, under it below md. */
  right?: React.ReactNode;
  /** When given, the whole row becomes an external anchor. */
  href?: string;
  testId?: string;
  /** Extra classes on the row (e.g. `border-b` for the last row). */
  className?: string;
};

const ROW =
  'grid grid-cols-[3.5rem_1fr] md:grid-cols-[4.5rem_1fr_auto] gap-x-4 md:gap-x-6 py-4 md:py-5 border-t border-border';

/**
 * "year | body | link" row primitive shared by press rows and other lists.
 * The parent adds `border-b` (via className) on the last row.
 */
export function Row({ left, children, right, href, testId, className }: RowProps) {
  const inner = (
    <>
      <span className="font-mono text-xs text-muted-foreground tabular-nums pt-1">{left}</span>
      <div className="min-w-0">
        {children}
        {right != null && (
          <p className="md:hidden mt-1 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">{right}</span>
          </p>
        )}
      </div>
      {right != null && (
        <span className="hidden md:inline-flex self-center font-mono text-xs text-muted-foreground items-center gap-1">
          {right}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-testid={testId}
        className={cn(ROW, 'transition-colors duration-150 hover:bg-muted/60 -mx-2 px-2', className)}
      >
        {inner}
      </a>
    );
  }

  return (
    <div data-testid={testId} className={cn(ROW, className)}>
      {inner}
    </div>
  );
}

export default Row;
