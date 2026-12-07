import { useState } from 'react';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils';

export type VideoSource =
  | Readonly<{ kind: 'youtube'; id: string }>
  | Readonly<{ kind: 'file'; src: string }>;

type VideoPlayerProps = {
  source: VideoSource;
  /** Still shown until the visitor presses play. */
  poster: string;
  /** Accessible name of the play button, e.g. "재생: 그곳은 이미 여기 강남". */
  playLabel: string;
  /** Frame shape — vertical shorts or horizontal films. */
  aspect: '9:16' | '16:9';
  testId?: string;
  className?: string;
};

const ASPECT = { '9:16': 'aspect-[9/16]', '16:9': 'aspect-video' } as const;

/**
 * Click-to-play facade. Only the poster loads with the page; the YouTube iframe
 * (privacy-enhanced domain) or the video file is requested after the visitor
 * presses play, so the page stays light and sets no third-party cookies up front.
 */
export function VideoPlayer({ source, poster, playLabel, aspect, testId, className }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const frame = cn('relative w-full overflow-hidden border border-border bg-foreground', ASPECT[aspect], className);

  if (playing) {
    return (
      <div className={frame} data-testid={testId}>
        {source.kind === 'youtube' ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&rel=0&playsinline=1`}
            title={playLabel}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <video
            src={source.src}
            poster={poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-contain"
          />
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={playLabel}
      className={cn(frame, 'group block cursor-pointer')}
      data-testid={testId}
    >
      <img
        src={poster}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-150 group-hover:opacity-90"
      />
      <span
        aria-hidden="true"
        className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 bg-background/95 px-2.5 py-1.5 font-mono text-[11px] text-foreground group-hover:text-primary transition-colors duration-150"
      >
        <Play className="w-3.5 h-3.5 fill-current" />
        PLAY
      </span>
    </button>
  );
}

export default VideoPlayer;
