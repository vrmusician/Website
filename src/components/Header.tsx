import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { APP_VERSION, SITE_LINKS } from '../data/projects';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-6">
        <div className="flex shrink-0 items-baseline gap-2.5 whitespace-nowrap">
          <a
            href="#home"
            onClick={closeMenu}
            className="shrink-0 whitespace-nowrap text-[17px] font-extrabold tracking-[-0.04em] text-ink transition-colors hover:text-accent"
          >
            VR<span className="text-accent">_</span>Musician
          </a>
          <span className="font-mono text-[11px] font-medium tabular-nums tracking-[0.02em] text-ink-muted">
            {APP_VERSION}
          </span>
        </div>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 text-[13px] font-medium text-ink-secondary md:flex"
        >
          <a
            href="#projects"
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-accent"
          >
            Projects
          </a>
          <a
            href="#tutorial"
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-accent"
          >
            Tutorial
          </a>
          <a
            href="#about"
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-accent"
          >
            About
          </a>
          <a
            href={SITE_LINKS.altspace}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 transition-colors hover:text-accent"
          >
            <span>AltspaceVR</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={SITE_LINKS.vradio}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-accent px-4 py-2 text-[13px] font-semibold text-accent-ink transition-all duration-150 hover:bg-accent-hover md:inline-flex"
          >
            <span>Open VRadio</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-line-strong hover:text-accent md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line bg-surface px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#projects"
              onClick={closeMenu}
              className="rounded-md px-3 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-elevated hover:text-accent"
            >
              Projects
            </a>
            <a
              href="#tutorial"
              onClick={closeMenu}
              className="rounded-md px-3 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-elevated hover:text-accent"
            >
              Tutorial
            </a>
            <a
              href="#about"
              onClick={closeMenu}
              className="rounded-md px-3 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-elevated hover:text-accent"
            >
              About
            </a>
            <a
              href={SITE_LINKS.altspace}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex items-center justify-between rounded-md px-3 py-3 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-elevated hover:text-accent"
            >
              <span>AltspaceVR</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="pt-2">
              <a
                href={SITE_LINKS.vradio}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
              >
                <span>Open VRadio</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
