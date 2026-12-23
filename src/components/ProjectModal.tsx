import { useEffect } from 'react';
import { ArrowUpRight, Glasses, Monitor, Smartphone, X } from 'lucide-react';
import { PLATFORM_META, type PlatformId, type ProjectItem } from '../data/projects';
import { MediaFrame } from './MediaFrame';
import { SplitImageLink } from './SplitImageLink';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function PlatformIcon({ platform }: { platform: PlatformId }) {
  if (platform === 'mobile') return <Smartphone className="h-4 w-4 text-accent" aria-hidden="true" />;
  if (platform === 'pc') return <Monitor className="h-4 w-4 text-accent" aria-hidden="true" />;
  return <Glasses className="h-4 w-4 text-accent" aria-hidden="true" />;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-line bg-surface shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative">
          {project.secondaryLink ? (
            <SplitImageLink
              src={project.image}
              alt={project.imageAlt}
              leftHref={project.url}
              leftLabel={project.primaryLabel ?? 'TuneHer'}
              rightHref={project.secondaryLink.url}
              rightLabel={project.secondaryLink.label}
              className="aspect-video w-full border-b border-line"
              fallbackTitle={project.title}
            />
          ) : (
            <MediaFrame
              src={project.image}
              alt={project.imageAlt}
              fit={project.imageFit}
              fallbackTitle={project.title}
              fallbackIcon={project.icon}
              className={`aspect-video w-full border-b border-line ${project.imageFit === 'contain' ? 'bg-[#0b0e14]' : ''}`}
            />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-canvas/85 text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
            <span className="text-accent">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-sage">{project.status}</span>
            {project.platformNote && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.platformNote}</span>
              </>
            )}
          </div>

          <h2
            id="project-modal-title"
            className="mt-2 text-3xl font-bold tracking-[-0.04em] text-ink"
          >
            {project.title}
          </h2>

          <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
            {project.fullDescription}
          </p>

          <ul className="mt-6 space-y-2 border-t border-line pt-5 text-sm text-ink-secondary">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-ink-secondary">
              {project.platforms.map((platform) => (
                <span
                  key={platform}
                  title={PLATFORM_META[platform].title}
                  className="inline-flex items-center gap-1.5"
                >
                  <PlatformIcon platform={platform} />
                  <span>{PLATFORM_META[platform].label}</span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 whitespace-nowrap rounded-md border border-line-strong px-4 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-ink-muted"
              >
                Close
              </button>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-accent px-4 py-2.5 text-[13px] font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
              >
                <span>{project.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              {project.secondaryLink && (
                <a
                  href={project.secondaryLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-accent/70 px-4 py-2.5 text-[13px] font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-ink"
                >
                  <span>{project.secondaryLink.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
