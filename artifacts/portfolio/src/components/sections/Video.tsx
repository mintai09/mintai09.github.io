import { ExternalLink } from 'lucide-react';
import { Row } from '@/components/Row';
import { Section } from '@/components/Section';
import { VideoPlayer } from '@/components/VideoPlayer';
import { LINKS, UI, VIDEO_ENTRIES, VIDEO_PROCESS, VIDEOS, type VideoWork } from '@/data/content';
import { useLang } from '@/i18n/LangContext';
import { cn } from '@/lib/utils';

function VideoCard({ video, wide, className }: { video: VideoWork; wide?: boolean; className?: string }) {
  const { t, fmt } = useLang();
  return (
    <figure id={`video-${video.id}`} className={cn('min-w-0 scroll-mt-20', className)}>
      <VideoPlayer
        source={video.source}
        poster={video.poster}
        aspect={video.aspect}
        playLabel={fmt(UI.videoPlay, { title: t(video.title) })}
        testId={`video-${video.id}`}
      />
      <figcaption className="mt-3">
        {video.badge && <p className="text-xs font-semibold text-primary break-keep">{t(video.badge)}</p>}
        <p className={cn('mt-0.5 font-semibold leading-[1.4] break-keep', wide ? 'text-lg' : 'text-[0.9375rem]')}>
          {t(video.title)}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground break-keep">{t(video.meta)}</p>
        <p
          className={cn(
            'mt-2 text-muted-foreground break-keep',
            wide ? 'text-sm leading-[1.7]' : 'text-[13px] leading-[1.6]',
          )}
        >
          {t(video.desc)}
        </p>
        {(video.role || video.href) && (
          <p className="mt-1.5 text-xs text-muted-foreground break-keep">
            {video.role && (
              <>
                {t(UI.videoRole)} · {t(video.role)}
              </>
            )}
            {video.role && video.href && ' · '}
            {video.href && (
              <a
                href={video.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-border underline-offset-4 hover:text-primary hover:decoration-current transition-colors duration-150"
              >
                {t(UI.videoWorkPage)}
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
          </p>
        )}
      </figcaption>
    </figure>
  );
}

/** 04 AI 영상 — production chain, playable films (wide, then vertical), and a list of other work. */
export default function Video() {
  const { t } = useLang();
  const wide = VIDEOS.filter((v) => v.aspect === '16:9');
  const vertical = VIDEOS.filter((v) => v.aspect === '9:16');

  return (
    <Section id="video" num="04" title={UI.secVideo} intro={UI.videoIntro}>
      <ol role="list" className="grid grid-cols-2 sm:grid-cols-5 gap-px bg-border border border-border">
        {VIDEO_PROCESS.map((p, i) => (
          <li key={i} className="bg-background px-4 py-3">
            <p className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</p>
            <p className="mt-0.5 font-semibold">{t(p.step)}</p>
            <p className="text-xs text-muted-foreground break-keep">{t(p.detail)}</p>
          </li>
        ))}
      </ol>

      <h3 className="mt-14 text-lg font-semibold">{t(UI.videoWideHeading)}</h3>
      <div className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-10">
        {wide.map((v, i) => (
          <VideoCard key={v.id} video={v} wide={i === 0} className={cn(i === 0 && 'sm:col-span-2')} />
        ))}
      </div>

      <h3 className="mt-14 text-lg font-semibold">{t(UI.videoShortsHeading)}</h3>
      <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8">
        {vertical.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>

      <h3 className="mt-14 text-lg font-semibold">{t(UI.videoMoreHeading)}</h3>
      <div className="mt-4">
        {VIDEO_ENTRIES.map((e, i) => (
          <Row key={i} left={e.date} className={cn(i === VIDEO_ENTRIES.length - 1 && 'border-b')}>
            <p className="font-medium break-keep">{t(e.title)}</p>
            <p className="mt-1 text-sm text-muted-foreground leading-[1.7] break-keep">{t(e.desc)}</p>
          </Row>
        ))}
      </div>

      <a
        href={LINKS.projectvWorks}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-1.5 border border-border px-4 py-2 text-sm font-medium hover:text-primary transition-colors duration-150"
        data-testid="link-video-all-works"
      >
        {t(UI.videoAllWorks)}
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </Section>
  );
}
