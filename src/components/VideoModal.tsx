import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { TUTORIAL_DATA } from '../data/projects';

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
}

export function VideoModal({ open, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-lg border border-line bg-surface shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
          <div className="min-w-0">
            <h2
              id="video-modal-title"
              className="truncate text-sm font-semibold text-ink sm:text-base"
            >
              {TUTORIAL_DATA.title}
            </h2>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={TUTORIAL_DATA.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 whitespace-nowrap font-mono text-xs text-accent transition-colors hover:text-accent-hover sm:inline-flex"
            >
              <span>Open on YouTube</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video tutorial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={TUTORIAL_DATA.embedUrl}
            title={TUTORIAL_DATA.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-3 sm:hidden">
          <a
            href={TUTORIAL_DATA.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent"
          >
            <span>Open on YouTube</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
