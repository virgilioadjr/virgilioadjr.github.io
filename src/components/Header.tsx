import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Header() {
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant/50">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-page-margin py-3 sm:py-gutter-md">
          {/* Brand Zone */}
          <a
            href="#intro"
            onClick={() => {
              setActiveId('');
              setMobileOpen(false);
            }}
            className="font-display text-title-lg text-light-on-surface whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
          >
            VAD<span className="text-psi-blue">.</span>JR
          </a>

          {/* Primary Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change py-1 border-b-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-xs ${
                    isActive
                      ? 'text-light-primary border-light-primary'
                      : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-light-primary-container px-gutter-lg py-2.5 text-light-on-primary-container font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Get in Touch
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-light-outline-variant/70 bg-light-surface-container-low px-3 text-light-on-surface hover:bg-light-surface-container-high active:bg-light-surface-container-highest transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 shrink-0" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 shrink-0" aria-hidden="true" />
              )}
              <span className="font-label text-label-md sm:hidden">
                {mobileOpen ? 'Close' : 'Menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-light-on-surface/40 backdrop-blur-[2px] cursor-default"
          />

          {/* Drawer Panel */}
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="relative z-10 flex h-full w-full max-w-[300px] flex-col bg-light-surface-container-lowest border-l border-light-outline-variant/50 shadow-[0_12px_40px_rgba(25,28,35,0.2)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant/50 px-gutter-lg py-gutter-md">
              <a
                href="#intro"
                onClick={() => {
                  setActiveId('');
                  setMobileOpen(false);
                }}
                className="font-display text-title-lg text-light-on-surface whitespace-nowrap shrink-0"
              >
                VAD<span className="text-psi-blue">.</span>JR
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-light-on-surface hover:bg-light-surface-container-high transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-gutter-xs overflow-y-auto px-gutter-md py-gutter-lg">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`rounded-md px-gutter-md py-3 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      isActive
                        ? 'bg-psi-blue-soft text-light-primary'
                        : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="border-t border-light-outline-variant/50 p-gutter-lg">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="inline-flex w-full items-center justify-center rounded-full bg-light-primary-container px-gutter-lg py-3 text-light-on-primary-container font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Get in Touch
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
