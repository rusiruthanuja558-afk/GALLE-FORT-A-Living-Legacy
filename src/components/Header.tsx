import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRIMARY_NAV_IDS, SECTION_LINKS, UI_COPY } from '../data/content';
import type { Language } from '../types';
import { t } from '../utils/heritage';

interface HeaderProps {
  lang: Language;
  activeSection: string;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (sectionId: string) => void;
}

export function Header({
  lang,
  activeSection,
  onLanguageChange,
  onNavigate,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const primaryLinks = SECTION_LINKS.filter((link) =>
    PRIMARY_NAV_IDS.includes(link.id as (typeof PRIMARY_NAV_IDS)[number]),
  );

  const handleNavClick = (sectionId: string) => {
    setDrawerOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="liquid-glass-nav mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 rounded-2xl px-4 sm:gap-8 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              handleNavClick('home');
            }}
            className="font-display shrink-0 whitespace-nowrap text-xl font-semibold tracking-wide text-[#f8fafc] transition-colors hover:text-[#e6d5b8] sm:text-2xl"
          >
            {t(UI_COPY.brand, lang)}
          </a>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {primaryLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-sm transition-colors ${
                    isActive
                      ? 'text-[#f8fafc] font-medium'
                      : 'text-[#cbd5e1]/80 hover:text-[#f8fafc]'
                  }`}
                >
                  {t(link.label, lang)}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[1px] bg-[#e6d5b8] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Chapter Index trigger on mobile/tablet */}
          <div className="flex shrink-0 items-center gap-2">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center rounded-xl border border-white/15 bg-black/35 p-0.5"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-[10px] px-3 text-xs font-medium transition-all ${
                  lang === 'en'
                    ? 'bg-[#f8fafc] text-[#06090e]'
                    : 'text-[#cbd5e1] hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('si')}
                aria-pressed={lang === 'si'}
                className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-[10px] px-3 text-xs font-medium transition-all ${
                  lang === 'si'
                    ? 'bg-[#f8fafc] text-[#06090e]'
                    : 'text-[#cbd5e1] hover:text-white'
                }`}
              >
                සිං
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t(UI_COPY.indexButton, lang)}
              aria-expanded={drawerOpen}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#f8fafc] transition-colors hover:bg-white/12 lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Glass Chapters Drawer for mobile & tablet */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm lg:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={t(UI_COPY.indexButton, lang)}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="liquid-glass ml-auto flex h-full w-full max-w-xs flex-col border-l border-white/15 p-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-display text-xl font-semibold text-[#f8fafc]">
                  {t(UI_COPY.brand, lang)}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={t(UI_COPY.close, lang)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-[#f8fafc] hover:bg-white/10"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="All chapters" className="mt-4 flex flex-1 flex-col gap-1 overflow-y-auto">
                {SECTION_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        handleNavClick(link.id);
                      }}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm transition-colors ${
                        isActive
                          ? 'bg-white/12 text-[#f8fafc] font-medium'
                          : 'text-[#cbd5e1] hover:bg-white/6 hover:text-white'
                      }`}
                    >
                      <span>{t(link.label, lang)}</span>
                      <span className="tabular-nums text-xs text-[#e6d5b8]/75">
                        {link.number}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
