import { useState } from 'react';
import {
  ArrowUpRight,
  Glasses,
  Monitor,
  Play,
  Smartphone,
} from 'lucide-react';
import { Header } from './components/Header';
import { MediaFrame } from './components/MediaFrame';
import { ProjectModal } from './components/ProjectModal';
import { SplitImageLink } from './components/SplitImageLink';
import { VideoModal } from './components/VideoModal';
import {
  HERO_MEDIA,
  PLATFORM_META,
  PROJECT_CATEGORIES,
  PROJECTS,
  SITE_LINKS,
  TUTORIAL_DATA,
  type PlatformId,
  type ProjectCategory,
  type ProjectItem,
} from './data/projects';

function PlatformIcon({ platform }: { platform: PlatformId }) {
  if (platform === 'mobile') return <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />;
  if (platform === 'pc') return <Monitor className="h-3.5 w-3.5" aria-hidden="true" />;
  return <Glasses className="h-3.5 w-3.5" aria-hidden="true" />;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <div id="home" className="min-h-screen bg-canvas text-ink">
      <Header />

      <main className="mx-auto max-w-[1160px] px-6">
        {/* Hero Split */}
        <section className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:py-20">
          <div className="flex flex-col justify-center">
            <p className="font-mono text-xs tracking-[0.06em] text-accent">
              Independent creator · Virtual worlds
            </p>

            <h1 className="mt-5 max-w-[560px] text-balance text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[1.0] font-extrabold tracking-[-0.055em] text-ink">
              Making things for <span className="text-accent">the next</span> world.
            </h1>

            <p className="mt-6 max-w-[490px] text-base leading-[1.75] text-ink-secondary sm:text-[17px]">
              I&apos;m VR_Musician. I create music tools and experiences for Altspace VR. Take a
              look at what I&apos;m working on.
            </p>

            <div className="mt-8" aria-label="Quick project links">
              <div className="grid max-w-[460px] grid-cols-3 gap-3">
                {PROJECTS.map((project) => (
                  <div key={project.id} className="group flex flex-col gap-1.5">
                    {project.secondaryLink ? (
                      <SplitImageLink
                        src={project.image}
                        alt={project.imageAlt}
                        leftHref={project.url}
                        leftLabel={project.primaryLabel ?? 'TuneHer'}
                        rightHref={project.secondaryLink.url}
                        rightLabel={project.secondaryLink.label}
                        compact
                        fallbackTitle={project.title}
                        className="aspect-video w-full rounded-md border border-line bg-surface transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-accent"
                      />
                    ) : (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title}`}
                        title={`Visit ${project.title}`}
                        className={`block aspect-video w-full overflow-hidden rounded-md border border-line transition-all duration-150 hover:-translate-y-0.5 hover:border-accent ${
                          project.imageFit === 'contain' ? 'bg-[#0b0e14]' : 'bg-surface'
                        }`}
                      >
                        <MediaFrame
                          src={project.image}
                          alt={project.imageAlt}
                          fit={project.imageFit}
                          fallbackTitle={project.title}
                          fallbackIcon={project.icon}
                          className="h-full w-full"
                          imgClassName="transition-transform duration-200 hover:scale-105"
                        />
                      </a>
                    )}
                    <div className="flex items-center justify-between gap-1 text-[11px] font-medium text-ink-secondary">
                      {project.secondaryLink ? (
                        <span className="flex w-full items-center justify-between gap-1 truncate">
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="truncate transition-colors hover:text-pink-200"
                          >
                            {project.primaryLabel ?? 'TuneHer'}
                          </a>
                          <span className="text-ink-muted" aria-hidden="true">
                            /
                          </span>
                          <a
                            href={project.secondaryLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="truncate transition-colors hover:text-accent"
                          >
                            {project.secondaryLink.label}
                          </a>
                        </span>
                      ) : (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 truncate transition-colors hover:text-accent"
                        >
                          <span className="truncate">{project.title}</span>
                          <ArrowUpRight className="h-3 w-3 shrink-0 text-ink-muted" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <figure className="m-0 w-full overflow-hidden rounded-lg border border-line bg-surface">
            <MediaFrame
              src={HERO_MEDIA.image}
              alt={HERO_MEDIA.alt}
              fallbackTitle="VR_Musician"
              fallbackIcon="stage"
              className="aspect-video w-full border-b border-line"
              imgClassName="object-[50%_22%]"
            />
            <figcaption className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5">
              <div>
                <div className="text-[15px] font-bold tracking-[-0.02em] text-ink">VR_Musician</div>
                <div className="mt-0.5 font-mono text-[11px] tracking-[0.04em] text-ink-secondary">
                  Musician · Creator · Builder
                </div>
              </div>
              <div className="font-mono text-[11px] tracking-[0.04em] text-ink-muted">
                On stage · In VR
              </div>
            </figcaption>
          </figure>
        </section>

        {/* Full-Width Highlights Strip */}
        <section
          aria-label="Creator highlights"
          className="grid grid-cols-2 gap-6 border-y border-line py-7 sm:grid-cols-4 sm:gap-8"
        >
          <div>
            <div className="font-mono text-2xl font-medium tabular-nums text-ink">03</div>
            <div className="mt-1 text-xs text-ink-muted">Active projects</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-medium text-ink">AltspaceVR</div>
            <div className="mt-1 text-xs text-ink-muted">Primary virtual space</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-medium text-ink">3-Way</div>
            <div className="mt-1 text-xs text-ink-muted">Mobile, PC &amp; VR ready</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-medium text-ink">No-Unity</div>
            <div className="mt-1 text-xs text-ink-muted">World-building guide</div>
          </div>
        </section>

        {/* Projects & Ideas */}
        <section id="projects" className="scroll-mt-20 py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.06em] text-accent">
                Made with curiosity
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.045em] text-ink sm:text-4xl">
                Projects &amp; Ideas
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Explore the tools and worlds I&apos;m building.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-surface p-1 md:self-auto"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-surface-elevated text-accent shadow-sm'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`mt-8 grid grid-cols-1 gap-5 ${
              visibleProjects.length === 1
                ? 'md:grid-cols-2 lg:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-accent/70"
              >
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
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`View details for ${project.title}`}
                    className="block w-full text-left"
                  >
                    <MediaFrame
                      src={project.image}
                      alt={project.imageAlt}
                      fit={project.imageFit}
                      fallbackTitle={project.title}
                      fallbackIcon={project.icon}
                      className={`aspect-video w-full border-b border-line ${project.imageFit === 'contain' ? 'bg-[#0b0e14]' : ''}`}
                      imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-sage">{project.status}</span>
                  </div>

                  <h3 className="mt-2.5 text-[22px] font-bold tracking-[-0.035em] text-ink">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-left transition-colors hover:text-accent"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.65] text-ink-secondary">
                    {project.shortDescription}
                  </p>

                  <div className="mt-auto pt-6">
                    <div
                      aria-label={`Compatible with ${project.platforms.map((p) => PLATFORM_META[p].label).join(', ')}`}
                      className="flex flex-wrap items-center gap-3 border-t border-line pt-4 text-xs text-ink-muted"
                    >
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

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      {project.secondaryLink ? (
                        <div className="flex items-center gap-3">
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-bold text-pink-200 transition-colors hover:text-pink-100"
                          >
                            <span>{project.primaryLabel ?? 'TuneHer'}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <span className="text-ink-muted" aria-hidden="true">
                            ·
                          </span>
                          <a
                            href={project.secondaryLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-bold text-accent transition-colors hover:text-accent-hover"
                          >
                            <span>{project.secondaryLink.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      ) : (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-bold text-accent transition-colors hover:text-accent-hover"
                        >
                          <span>{project.ctaLabel}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="whitespace-nowrap text-xs font-medium text-ink-muted transition-colors hover:text-ink"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Featured Tutorial Spotlight */}
        <section
          id="tutorial"
          className="scroll-mt-20 border-t border-line py-16 lg:py-20"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              aria-label={`Play video: ${TUTORIAL_DATA.title}`}
              className="group relative block w-full overflow-hidden rounded-lg border border-line bg-surface text-left transition-colors hover:border-accent/70"
            >
              <MediaFrame
                src={TUTORIAL_DATA.image}
                alt={TUTORIAL_DATA.imageAlt}
                fallbackTitle="AltspaceVR Tutorial"
                fallbackIcon="world"
                className="aspect-video w-full"
                imgClassName="transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-canvas/80 via-canvas/20 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-canvas/80 text-accent transition-transform duration-150 group-hover:scale-105 group-hover:bg-accent group-hover:text-accent-ink">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>
              </span>
            </button>

            <div>
              <p className="font-mono text-xs tracking-[0.06em] text-accent">
                {TUTORIAL_DATA.kicker}
              </p>
              <h2 className="mt-3 text-balance text-2xl font-bold tracking-[-0.04em] text-ink sm:text-[30px] sm:leading-[1.15]">
                {TUTORIAL_DATA.title}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-ink-secondary">
                {TUTORIAL_DATA.description}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-ink-muted">
                {TUTORIAL_DATA.highlights.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-accent px-5 py-2.5 text-[13px] font-bold text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Play tutorial</span>
                </button>
                <a
                  href={TUTORIAL_DATA.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-accent transition-colors hover:text-accent-hover"
                >
                  <span>Watch on YouTube</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-line py-14 lg:py-16"
        >
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-[620px]">
              <p className="font-mono text-xs tracking-[0.06em] text-accent">
                A little about me
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-ink sm:text-[32px]">
                Building in the spaces between.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-ink-secondary">
                VR_Musician is an independent creator working across software, music, and virtual
                experiences. This is the home for current projects and the places you can try them.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
              <p className="font-mono text-xs tracking-[0.06em] text-ink-secondary">
                Making what&apos;s next
              </p>
              <a
                href={SITE_LINKS.altspace}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-accent transition-colors hover:text-accent-hover"
              >
                <span>Explore AltspaceVR (altvr.app)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 px-6 py-7 font-mono text-[11px] text-ink-muted sm:flex-row sm:items-center">
          <span>© 2026 VR_Musician</span>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#projects" className="transition-colors hover:text-accent">
              Projects
            </a>
            <a href="#tutorial" className="transition-colors hover:text-accent">
              Tutorial
            </a>
            <a href="#about" className="transition-colors hover:text-accent">
              About
            </a>
            <a
              href={SITE_LINKS.altspace}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              AltspaceVR
            </a>
          </div>
          <span className="text-ink-secondary">Made for the virtual frontier</span>
        </div>
      </footer>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  );
}
