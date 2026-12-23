import { ArrowUpRight } from 'lucide-react';
import { MediaFrame } from './MediaFrame';

interface SplitImageLinkProps {
  src: string;
  alt: string;
  leftHref: string;
  leftLabel: string;
  rightHref: string;
  rightLabel: string;
  className?: string;
  compact?: boolean;
  fallbackTitle?: string;
}

export function SplitImageLink({
  src,
  alt,
  leftHref,
  leftLabel,
  rightHref,
  rightLabel,
  className = '',
  compact = false,
  fallbackTitle = 'TuneHer / TuneHim',
}: SplitImageLinkProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <MediaFrame
        src={src}
        alt={alt}
        fallbackTitle={fallbackTitle}
        fallbackIcon="companion"
        className="h-full w-full"
      />

      {/* Left diagonal hotspot: TuneHer */}
      <a
        href={leftHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${leftLabel}`}
        title={`Visit ${leftLabel} (${leftHref})`}
        style={{ clipPath: 'polygon(0 0, 56% 0, 49% 100%, 0 100%)' }}
        className="group/left absolute inset-0 z-10 flex items-end justify-start bg-pink-400/0 transition-colors duration-150 hover:bg-pink-400/15 focus-visible:bg-pink-400/20 focus-visible:outline-none"
      >
        {!compact && (
          <span className="m-3 inline-flex items-center gap-1 rounded bg-canvas/85 px-2.5 py-1 font-mono text-[11px] font-medium text-pink-200 opacity-0 transition-opacity duration-150 group-hover/left:opacity-100 group-focus-visible/left:opacity-100">
            <span>{leftLabel}</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </span>
        )}
      </a>

      {/* Right diagonal hotspot: TuneHim */}
      <a
        href={rightHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${rightLabel}`}
        title={`Visit ${rightLabel} (${rightHref})`}
        style={{ clipPath: 'polygon(56% 0, 100% 0, 100% 100%, 49% 100%)' }}
        className="group/right absolute inset-0 z-10 flex items-end justify-end bg-sky-400/0 transition-colors duration-150 hover:bg-sky-400/15 focus-visible:bg-sky-400/20 focus-visible:outline-none"
      >
        {!compact && (
          <span className="m-3 inline-flex items-center gap-1 rounded bg-canvas/85 px-2.5 py-1 font-mono text-[11px] font-medium text-accent opacity-0 transition-opacity duration-150 group-hover/right:opacity-100 group-focus-visible/right:opacity-100">
            <span>{rightLabel}</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </span>
        )}
      </a>
    </div>
  );
}
