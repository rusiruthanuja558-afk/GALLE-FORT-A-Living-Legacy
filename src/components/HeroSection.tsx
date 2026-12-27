import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_FACTS, UI_COPY } from '../data/content';
import type { Language } from '../types';
import { t } from '../utils/heritage';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ lang, onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#06090e]"
    >
      {/* Full-screen real aerial photography with slow Ken Burns zoom */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <ResilientImage
          file="aerial-peninsula.jpg"
          alt="Aerial golden-hour view of Galle Fort peninsula surrounded by the Indian Ocean"
          priority
          className="ken-burns h-full w-full object-cover object-center"
        />
        {/* Measured cinematic dark scrim for 4.5:1+ contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#06090e]/75 via-[#06090e]/42 to-[#06090e]/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#06090e]/82 via-[#06090e]/28 to-[#06090e]/35"
        />
      </div>

      {/* Top breathing space beneath fixed glass header */}
      <div className="h-24 shrink-0 sm:h-28" aria-hidden="true" />

      {/* Hero Center Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs tracking-[0.2em] text-[#e6d5b8] tabular-nums sm:text-sm"
          >
            {t(UI_COPY.heroKicker, lang)}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display mt-4 text-balance text-5xl font-semibold leading-[0.98] tracking-[0.04em] text-[#f8fafc] sm:text-7xl lg:text-[5.5rem]"
          >
            {t(UI_COPY.heroTitle, lang)}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="font-display mt-4 text-2xl font-normal italic text-[#e6d5b8] sm:text-3xl"
          >
            {t(UI_COPY.heroSubtitleEn, lang)}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 text-base font-medium tracking-wide text-[#f1f5f9]/92 sm:text-lg"
          >
            {t(UI_COPY.heroSubtitleSi, lang)}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-2xl text-sm leading-relaxed text-[#e2e8f0]/88 sm:text-base"
          >
            {t(UI_COPY.heroLead, lang)}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#f8fafc] px-6 py-3 text-sm font-semibold text-[#06090e] transition-all hover:bg-[#e6d5b8]"
            >
              <span>{t(UI_COPY.heroPrimaryCta, lang)}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="liquid-glass glass-sheen inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm font-medium text-[#f8fafc] transition-colors hover:border-[#38bdf8]/45"
            >
              <span>{t(UI_COPY.heroSecondaryCta, lang)}</span>
              <ArrowUpRight className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom full-width historical fact strip + animated scroll indicator */}
      <div className="relative z-10 mx-auto mt-14 w-full max-w-[1280px] px-5 pb-8 sm:px-8 sm:pb-10 lg:px-10">
        <div className="liquid-glass-card rounded-2xl p-5 sm:p-6">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {HERO_FACTS.map((fact) => (
              <div key={fact.value} className="space-y-1">
                <p className="font-display text-2xl font-semibold text-[#f8fafc] tabular-nums sm:text-3xl">
                  {fact.value}
                </p>
                <p className="text-xs leading-snug text-[#cbd5e1]/80 sm:text-sm">
                  {t(fact.label, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="mx-auto mt-6 flex flex-col items-center gap-2 text-xs text-[#cbd5e1]/75 transition-colors hover:text-[#f8fafc]"
        >
          <span>{t(UI_COPY.scrollCue, lang)}</span>
          <span className="h-8 w-[1px] overflow-hidden bg-white/20" aria-hidden="true">
            <span className="scroll-indicator-line block h-full w-full bg-[#e6d5b8]" />
          </span>
        </button>
      </div>
    </section>
  );
}
