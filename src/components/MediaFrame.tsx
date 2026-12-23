import { useState } from 'react';
import { AudioWaveform, Compass, Music2 } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
  fallbackTitle: string;
  fallbackIcon?: 'world' | 'companion' | 'radio' | 'stage';
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  fit = 'cover',
  fallbackTitle,
  fallbackIcon = 'stage',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  const IconComponent =
    fallbackIcon === 'world'
      ? Compass
      : fallbackIcon === 'companion'
        ? AudioWaveform
        : Music2;

  return (
    <div className={`relative overflow-hidden bg-surface-elevated ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1b1c1b] via-[#151717] to-[#101212] p-6 text-center">
          <IconComponent className="h-8 w-8 text-accent/80" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-mono text-xs tracking-wide text-ink-muted">{fallbackTitle}</span>
        </div>
      )}
    </div>
  );
}
