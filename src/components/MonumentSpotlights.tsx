import { Maximize2 } from 'lucide-react';
import { CLOCK_TOWER_SPECS, LIGHTHOUSE_SPECS, UI_COPY } from '../data/content';
import type { Language } from '../types';
import { t } from '../utils/heritage';
import { ResilientImage } from './ResilientImage';

interface MonumentSpotlightsProps {
  lang: Language;
  onInspectPhoto: (file: string) => void;
}

export function MonumentSpotlights({ lang, onInspectPhoto }: MonumentSpotlightsProps) {
  return (
    <>
      {/* 06. LIGHTHOUSE — Monumental Maritime Glass Showcase */}
      <section
        id="lighthouse"
        className="relative overflow-hidden py-24 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06090e] via-[#091828]/80 to-[#06090e]"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            {/* Primary Lighthouse Hero Frame */}
            <div className="wall-stage reveal-section flex flex-col justify-center lg:col-span-7">
              <button
                type="button"
                onClick={() => onInspectPhoto('hero-lighthouse.jpg')}
                className="wall-panel-left group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 text-left lg:h-full lg:max-h-[640px]"
                aria-label={lang === 'en' ? 'Inspect Galle Lighthouse photograph' : 'ගාලු ප්‍රදීපාගාර ඡායාරූපය බලන්න'}
              >
                <ResilientImage
                  file="hero-lighthouse.jpg"
                  alt="Galle Fort Lighthouse beside coconut palms and Meeran Jumma Mosque"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#06090e]/75 via-transparent to-transparent"
                />
                <span className="liquid-glass absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl text-white/90 opacity-85 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="absolute bottom-5 left-6 text-xs text-[#e6d5b8] tabular-nums">
                  Utrecht Bastion · 1939 Concrete Tower · 26.5 m
                </p>
              </button>
            </div>

            {/* Right Story + Specs + Secondary Beach Photo */}
            <div className="reveal-section flex flex-col justify-between gap-8 lg:col-span-5">
              <div>
                <p className="text-xs tracking-[0.2em] text-[#38bdf8] tabular-nums">
                  {t(UI_COPY.lighthouseKicker, lang)}
                </p>
                <h2 className="font-display mt-4 text-balance text-3xl font-semibold leading-tight text-[#f8fafc] sm:text-5xl">
                  {t(UI_COPY.lighthouseHeading, lang)}
                </h2>
                <p className="mt-5 text-sm leading-[1.8] text-[#cbd5e1]/90 sm:text-base">
                  {t(UI_COPY.lighthouseBody, lang)}
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/12 pt-6">
                  {LIGHTHOUSE_SPECS.map((spec) => (
                    <div key={spec.label.en}>
                      <dt className="text-xs text-[#94a3b8]">{t(spec.label, lang)}</dt>
                      <dd className="mt-1 font-display text-2xl text-[#f8fafc] tabular-nums">
                        {typeof spec.value === 'string' ? spec.value : t(spec.value, lang)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                onClick={() => onInspectPhoto('lighthouse-beach.jpg')}
                className="group liquid-glass-card overflow-hidden rounded-2xl p-2 text-left"
              >
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
                  <ResilientImage
                    file="lighthouse-beach.jpg"
                    alt="Sheltered beach beside Utrecht Bastion at Galle Fort"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="px-2 pb-1 pt-2.5 text-xs text-[#cbd5e1]/80">
                  {lang === 'en'
                    ? 'Shallow reef shore wrapping east of Utrecht Bastion'
                    : 'යූට්‍රෙක්ට් අට්ටාලයට නැගෙනහිරින් පිහිටි නිසංසල වෙරළ තීරය'}
                </p>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="hairline mx-auto max-w-[1280px]" aria-hidden="true" />

      {/* 07. DUTCH HOSPITAL — Warm Limestone Arcade Showcase */}
      <section
        id="dutch-hospital"
        className="relative overflow-hidden py-24 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="arch-light-sweep pointer-events-none absolute -top-20 left-1/4 h-[460px] w-[560px] rounded-full blur-3xl opacity-60"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="reveal-section max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#e6d5b8] tabular-nums">
              {t(UI_COPY.hospitalKicker, lang)}
            </p>
            <h2 className="font-display mt-4 text-balance text-3xl font-semibold leading-tight text-[#f8fafc] sm:text-5xl">
              {t(UI_COPY.hospitalHeading, lang)}
            </h2>
            <p className="mt-4 text-sm leading-[1.8] text-[#cbd5e1]/90 sm:text-base">
              {t(UI_COPY.hospitalBody, lang)}
            </p>
          </div>

          <div className="wall-stage mt-12 grid items-stretch gap-6 lg:grid-cols-12">
            <button
              type="button"
              onClick={() => onInspectPhoto('dutch-hospital-courtyard.jpg')}
              className="wall-panel-left reveal-section group liquid-glass-card overflow-hidden rounded-3xl p-2 text-left lg:col-span-7"
            >
              <div className="relative aspect-[16/10] h-full w-full overflow-hidden rounded-[20px]">
                <ResilientImage
                  file="dutch-hospital-courtyard.jpg"
                  alt="Restored inner courtyard arcade of the Old Dutch Hospital in Galle Fort"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#06090e]/75 via-transparent to-transparent"
                />
                <p className="absolute bottom-4 left-5 text-xs text-[#f8fafc]">
                  {lang === 'en'
                    ? 'Restored courtyard & terracotta roof arcade (reopened 2014)'
                    : 'ප්‍රතිසංස්කරණය කරන ලද මැද මිදුල සහ ආරුක්කු ආලින්දය (2014)'}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onInspectPhoto('dutch-hospital.jpg')}
              className="wall-panel-right reveal-section group liquid-glass-card overflow-hidden rounded-3xl p-2 text-left lg:col-span-5"
            >
              <div className="relative aspect-[4/3] h-full w-full overflow-hidden rounded-[20px]">
                <ResilientImage
                  file="dutch-hospital.jpg"
                  alt="Historic street-facing colonnade of the Old Dutch Hospital before restoration"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#06090e]/80 via-transparent to-transparent"
                />
                <p className="absolute bottom-4 left-5 text-xs text-[#e6d5b8]">
                  {lang === 'en'
                    ? 'Archival Hospital Street elevation (c. 1677–1680s)'
                    : 'රෝහල් වීදිය දෙසින් පැරණි ලන්දේසි රෝහලේ දසුන'}
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      <div className="hairline mx-auto max-w-[1280px]" aria-hidden="true" />

      {/* 08. CLOCK TOWER — Asymmetric Stone Monolith */}
      <section
        id="clock-tower"
        className="relative overflow-hidden py-24 sm:py-32"
      >
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="reveal-section flex flex-col justify-center lg:col-span-5">
              <p className="text-xs tracking-[0.2em] text-[#e6d5b8] tabular-nums">
                {t(UI_COPY.clockKicker, lang)}
              </p>
              <h2 className="font-display mt-4 text-balance text-3xl font-semibold leading-tight text-[#f8fafc] sm:text-5xl">
                {t(UI_COPY.clockHeading, lang)}
              </h2>
              <p className="mt-5 text-sm leading-[1.8] text-[#cbd5e1]/90 sm:text-base">
                {t(UI_COPY.clockBody, lang)}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/12 pt-6">
                {CLOCK_TOWER_SPECS.map((spec) => (
                  <div key={spec.label.en}>
                    <dt className="text-xs text-[#94a3b8]">{t(spec.label, lang)}</dt>
                    <dd className="mt-1 font-display text-2xl text-[#f8fafc] tabular-nums">
                      {typeof spec.value === 'string' ? spec.value : t(spec.value, lang)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="grid gap-5 sm:grid-cols-12 lg:col-span-7">
              <button
                type="button"
                onClick={() => onInspectPhoto('clock-tower-wide.jpg')}
                className="group liquid-glass-card overflow-hidden rounded-3xl p-2 text-left sm:col-span-8"
              >
                <div className="relative aspect-[4/3] h-full overflow-hidden rounded-[20px]">
                  <ResilientImage
                    file="clock-tower-wide.jpg"
                    alt="Galle Clock Tower overlooking Moon Bastion and Galle Harbour"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#06090e]/70 via-transparent to-transparent"
                  />
                  <p className="absolute bottom-4 left-5 text-xs text-[#f8fafc]">
                    {lang === 'en'
                      ? 'Moon Bastion rampart & harbour outlook'
                      : 'සඳ අට්ටාලය සහ වරාය දසුන'}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onInspectPhoto('clock-tower.jpg')}
                className="group liquid-glass-card overflow-hidden rounded-3xl p-2 text-left sm:col-span-4"
              >
                <div className="relative aspect-[2/3] h-full min-h-[260px] overflow-hidden rounded-[20px]">
                  <ResilientImage
                    file="clock-tower.jpg"
                    alt="Architectural vertical view of the Galle Clock Tower granite masonry"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 09. RAMPARTS & OCEAN VIEWS — Full-Bleed Twilight Horizon Band */}
      <section
        id="ramparts"
        className="relative overflow-hidden py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute inset-0">
          <ResilientImage
            file="sunset-ramparts.jpg"
            alt="Sunset over the Indian Ocean viewed from Galle Fort ramparts"
            className="parallax-media h-full w-full scale-110 object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#06090e] via-[#06090e]/60 to-[#06090e]"
          />
        </div>

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="reveal-section max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#e6d5b8] tabular-nums">
              {t(UI_COPY.rampartsKicker, lang)}
            </p>
            <h2 className="font-display mt-4 text-balance text-3xl font-semibold leading-tight text-[#f8fafc] sm:text-5xl">
              {t(UI_COPY.rampartsHeading, lang)}
            </h2>
            <p className="mt-4 text-sm leading-[1.8] text-[#e2e8f0]/90 sm:text-base">
              {t(UI_COPY.rampartsBody, lang)}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                file: 'flag-rock-ocean.jpg',
                title: { en: 'Flag Rock Bastion', si: 'ෆ්ලැග් රොක් අට්ටාලය' },
                meta: { en: 'Southernmost headland', si: 'දකුණු කෙළවර' },
              },
              {
                file: 'ramparts-main.jpg',
                title: { en: 'Western Sea Wall', si: 'බටහිර මුහුදු පවුර' },
                meta: { en: 'Coral & granite walkway', si: 'කොරල් හා කළුගල් මාවත' },
              },
              {
                file: 'sunset-horizon.jpg',
                title: { en: 'Indian Ocean Dusk', si: 'සාගරයේ සැන්දෑ අහස' },
                meta: { en: 'Evening tide horizon', si: 'සැන්දෑ ක්ෂිතිජය' },
              },
            ].map((item) => (
              <button
                key={item.file}
                type="button"
                onClick={() => onInspectPhoto(item.file)}
                className="reveal-section group liquid-glass glass-sheen overflow-hidden rounded-3xl p-2 text-left"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[20px]">
                  <ResilientImage
                    file={item.file}
                    alt={t(item.title, lang)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-3 px-3 py-4">
                  <h3 className="font-display text-xl font-semibold text-[#f8fafc]">
                    {t(item.title, lang)}
                  </h3>
                  <span className="shrink-0 text-xs text-[#e6d5b8]/85">
                    {t(item.meta, lang)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
