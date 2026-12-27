import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { TIMELINE_EVENTS, UI_COPY } from '../data/content';
import type { Language } from '../types';
import { t } from '../utils/heritage';
import { ResilientImage } from './ResilientImage';

interface AboutAndHistoryProps {
  lang: Language;
}

export function AboutAndHistory({ lang }: AboutAndHistoryProps) {
  const [selectedIndex, setSelectedIndex] = useState(2); // Default to 1640 VOC expansion
  const activeEvent = TIMELINE_EVENTS[selectedIndex];

  return (
    <>
      {/* 02. ABOUT GALLE FORT — Architectural Exhibition Wall */}
      <section
        id="about"
        className="relative overflow-hidden py-24 sm:py-32"
      >
        {/* Subtle animated architectural grid texture */}
        <div
          aria-hidden="true"
          className="arch-wall-texture pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="arch-light-sweep pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full blur-3xl"
        />

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Narrative Column */}
            <div className="reveal-section flex flex-col justify-center lg:col-span-5">
              <p className="text-xs tracking-[0.2em] text-[#e6d5b8] tabular-nums">
                {t(UI_COPY.aboutKicker, lang)}
              </p>
              <h2 className="font-display mt-4 text-balance text-3xl font-semibold leading-tight text-[#f8fafc] sm:text-5xl">
                {t(UI_COPY.aboutHeading, lang)}
              </h2>
              <div className="hairline my-6 w-28" aria-hidden="true" />
              <p className="max-w-prose text-sm leading-[1.8] text-[#cbd5e1]/90 sm:text-base">
                {t(UI_COPY.aboutBodyOne, lang)}
              </p>
              <p className="mt-4 max-w-prose text-sm leading-[1.8] text-[#cbd5e1]/80 sm:text-base">
                {t(UI_COPY.aboutBodyTwo, lang)}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
                <div>
                  <dt className="text-xs text-[#94a3b8]">
                    {lang === 'en' ? 'UNESCO Criterion' : 'යුනෙස්කෝ නිර්ණායකය'}
                  </dt>
                  <dd className="mt-1 font-display text-2xl text-[#f8fafc] tabular-nums">
                    Criterion iv
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#94a3b8]">
                    {lang === 'en' ? 'Historic Bastions' : 'ඓතිහාසික අට්ටාල'}
                  </dt>
                  <dd className="mt-1 font-display text-2xl text-[#f8fafc] tabular-nums">
                    14 Bastions
                  </dd>
                </div>
              </dl>
            </div>

            {/* Layered 3D-inspired Architectural Wall Photo Panel */}
            <div className="wall-stage reveal-section flex flex-col justify-center lg:col-span-7">
              <div className="wall-panel-right glass-sheen liquid-glass-card rounded-3xl p-2 sm:p-3">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[20px]">
                  <ResilientImage
                    file="aerial-fort.jpg"
                    alt={t(UI_COPY.aboutAerialCaption, lang)}
                    className="parallax-media h-full w-full scale-105 object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#06090e]/85 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                    <p className="text-xs tracking-wide text-[#e6d5b8] tabular-nums">
                      Utrecht Bastion · 6.0247° N, 80.2194° E
                    </p>
                    <p className="mt-1.5 max-w-lg text-sm text-[#f1f5f9]">
                      {t(UI_COPY.aboutAerialCaption, lang)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating offset secondary detail card positioned cleanly without overlapping captions */}
              <div className="float-slow liquid-glass mt-5 self-end rounded-2xl px-5 py-4 sm:mr-4 sm:max-w-sm">
                <p className="text-xs text-[#38bdf8] tabular-nums">
                  {lang === 'en' ? '1588 → Present' : '1588 → වර්තමානය'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#e2e8f0]/90">
                  {lang === 'en'
                    ? 'A continuous fusion of Portuguese outlines, Dutch coral engineering, and Sri Lankan daily life.'
                    : 'පෘතුගීසි ආරම්භය, ලන්දේසි කොරල් ගල් නිර්මාණ සහ ශ්‍රී ලාංකික ජන ජීවිතයේ අඛණ්ඩ සුසංයෝගය.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hairline mx-auto max-w-[1280px]" aria-hidden="true" />

      {/* 03. HISTORY & HERITAGE — Interactive Exhibition Timeline */}
      <section
        id="history"
        className="relative overflow-hidden py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="reveal-section max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#e6d5b8] tabular-nums">
              {t(UI_COPY.historyKicker, lang)}
            </p>
            <h2 className="font-display mt-4 text-balance text-3xl font-semibold leading-tight text-[#f8fafc] sm:text-5xl">
              {t(UI_COPY.historyHeading, lang)}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1]/85 sm:text-base">
              {t(UI_COPY.historyLead, lang)}
            </p>
          </div>

          {/* Interactive Chronology Rail */}
          <div
            role="tablist"
            aria-label={t(UI_COPY.historyKicker, lang)}
            className="mt-10 flex gap-2 overflow-x-auto pb-2"
          >
            {TIMELINE_EVENTS.map((event, index) => {
              const active = index === selectedIndex;
              return (
                <button
                  key={event.year}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIndex(index)}
                  className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl border px-4 py-2 text-sm tabular-nums transition-all ${
                    active
                      ? 'border-[#e6d5b8]/60 bg-[#f8fafc] font-semibold text-[#06090e]'
                      : 'border-white/12 bg-white/4 text-[#cbd5e1] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {event.year}
                </button>
              );
            })}
          </div>

          {/* Animated Exhibition Wall Panel for Active Era */}
          <div className="wall-stage mt-8">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeEvent.year}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="liquid-glass-card grid items-stretch overflow-hidden rounded-3xl lg:grid-cols-12"
              >
                <div className="relative min-h-[280px] overflow-hidden lg:col-span-7 lg:min-h-[420px]">
                  <ResilientImage
                    file={activeEvent.photo}
                    alt={t(activeEvent.title, lang)}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#070c14]/75 hidden lg:block"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
                  <div>
                    <p className="text-xs tracking-[0.18em] text-[#38bdf8]">
                      {t(activeEvent.era, lang)} · {activeEvent.year}
                    </p>
                    <p className="font-display mt-3 text-5xl font-semibold text-[#e6d5b8] tabular-nums sm:text-6xl">
                      {activeEvent.year}
                    </p>
                    <h3 className="font-display mt-4 text-balance text-2xl font-semibold text-[#f8fafc] sm:text-3xl">
                      {t(activeEvent.title, lang)}
                    </h3>
                    <p className="mt-4 text-sm leading-[1.8] text-[#cbd5e1]/90 sm:text-base">
                      {t(activeEvent.description, lang)}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#94a3b8]">
                    <span className="tabular-nums">
                      {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                      {String(TIMELINE_EVENTS.length).padStart(2, '0')}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex(
                            (prev) => (prev - 1 + TIMELINE_EVENTS.length) % TIMELINE_EVENTS.length,
                          )
                        }
                        className="min-h-[38px] rounded-lg border border-white/15 px-3 text-xs text-[#f8fafc] transition-colors hover:bg-white/10"
                      >
                        {lang === 'en' ? 'Previous' : 'පෙර'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex((prev) => (prev + 1) % TIMELINE_EVENTS.length)
                        }
                        className="min-h-[38px] rounded-lg border border-white/15 px-3 text-xs text-[#f8fafc] transition-colors hover:bg-white/10"
                      >
                        {lang === 'en' ? 'Next' : 'ඊළඟ'}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
