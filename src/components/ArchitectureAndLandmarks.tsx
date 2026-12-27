import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { ARCHITECTURAL_LAYERS, LANDMARKS, UI_COPY } from '../data/content';
import type { Language } from '../types';
import { t } from '../utils/heritage';
import { ResilientImage } from './ResilientImage';

interface ArchitectureAndLandmarksProps {
  lang: Language;
  onInspectPhoto: (file: string) => void;
}

export function ArchitectureAndLandmarks({
  lang,
  onInspectPhoto,
}: ArchitectureAndLandmarksProps) {
  const [selectedLandmarkId, setSelectedLandmarkId] = useState(LANDMARKS[0].id);
  const activeLandmark =
    LANDMARKS.find((item) => item.id === selectedLandmarkId) ?? LANDMARKS[0];

  return (
    <>
      {/* 04. ARCHITECTURE — Perspective Layered Exhibition Wall Panels */}
      <section
        id="architecture"
        className="relative overflow-hidden py-24 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="arch-wall-texture pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="reveal-section max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#e6d5b8] tabular-nums">
              {t(UI_COPY.archKicker, lang)}
            </p>
            <h2 className="font-display mt-4 text-balance text-3xl font-semibold leading-tight text-[#f8fafc] sm:text-5xl">
              {t(UI_COPY.archHeading, lang)}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1]/85 sm:text-base">
              {t(UI_COPY.archLead, lang)}
            </p>
          </div>

          <div className="wall-stage mt-14 grid gap-8 md:grid-cols-2 lg:gap-10">
            {ARCHITECTURAL_LAYERS.map((layer, index) => {
              const isLeft = index % 2 === 0;
              return (
                <article
                  key={layer.id}
                  className={`${
                    isLeft ? 'wall-panel-left' : 'wall-panel-right'
                  } reveal-section liquid-glass-card group flex flex-col overflow-hidden rounded-3xl`}
                >
                  <button
                    type="button"
                    onClick={() => onInspectPhoto(layer.photo)}
                    aria-label={`${t(layer.title, lang)} — ${lang === 'en' ? 'View photograph' : 'ඡායාරූපය බලන්න'}`}
                    className="relative aspect-[16/10] w-full overflow-hidden text-left"
                  >
                    <ResilientImage
                      file={layer.photo}
                      alt={t(layer.title, lang)}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#06090e]/78 via-[#06090e]/15 to-transparent"
                    />
                    <p className="absolute bottom-4 left-5 text-xs tracking-wide text-[#e6d5b8] tabular-nums">
                      {layer.number} · {t(layer.period, lang)}
                    </p>
                  </button>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="font-display text-2xl font-semibold text-[#f8fafc] sm:text-[1.75rem]">
                      {t(layer.title, lang)}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.75] text-[#cbd5e1]/90">
                      {t(layer.summary, lang)}
                    </p>
                    <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#94a3b8]">
                      {t(layer.detail, lang)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="hairline mx-auto max-w-[1280px]" aria-hidden="true" />

      {/* 05. HISTORICAL LANDMARKS — Interactive Exhibition Showcase */}
      <section
        id="landmarks"
        className="relative overflow-hidden py-24 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="arch-light-sweep pointer-events-none absolute -bottom-24 left-0 h-[480px] w-[480px] rounded-full blur-3xl"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="reveal-section max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#e6d5b8] tabular-nums">
              {t(UI_COPY.landmarksKicker, lang)}
            </p>
            <h2 className="font-display mt-4 text-balance text-3xl font-semibold leading-tight text-[#f8fafc] sm:text-5xl">
              {t(UI_COPY.landmarksHeading, lang)}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1]/85 sm:text-base">
              {t(UI_COPY.landmarksLead, lang)}
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
            {/* Left Landmark Selector List */}
            <div
              role="tablist"
              aria-label={t(UI_COPY.landmarksKicker, lang)}
              className="flex flex-col gap-2 lg:col-span-5"
            >
              {LANDMARKS.map((landmark) => {
                const isSelected = landmark.id === activeLandmark.id;
                return (
                  <button
                    key={landmark.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedLandmarkId(landmark.id)}
                    className={`flex min-h-[68px] w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all ${
                      isSelected
                        ? 'liquid-glass border-[#e6d5b8]/45 text-[#f8fafc]'
                        : 'border-white/8 bg-white/[0.02] text-[#cbd5e1]/80 hover:border-white/20 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-display truncate text-xl font-semibold">
                        {t(landmark.title, lang)}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#94a3b8]">
                        {t(landmark.subtitle, lang)}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-sm tabular-nums ${
                        isSelected ? 'text-[#e6d5b8]' : 'text-[#64748b]'
                      }`}
                    >
                      {landmark.year}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Exhibition Plate */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeLandmark.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="liquid-glass-card glass-sheen flex h-full flex-col overflow-hidden rounded-3xl"
                >
                  <button
                    type="button"
                    onClick={() => onInspectPhoto(activeLandmark.photo)}
                    aria-label={`${t(activeLandmark.title, lang)} — ${lang === 'en' ? 'Open fullscreen photograph' : 'ඡායාරූපය පූර්ණ තිරයේ බලන්න'}`}
                    className="relative aspect-[16/10] w-full overflow-hidden text-left"
                  >
                    <ResilientImage
                      file={activeLandmark.photo}
                      alt={t(activeLandmark.title, lang)}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#06090e]/82 via-transparent to-transparent"
                    />
                    <p className="absolute bottom-4 left-6 text-xs text-[#e6d5b8] tabular-nums">
                      {activeLandmark.year} · {t(activeLandmark.highlight, lang)}
                    </p>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <h3 className="font-display text-3xl font-semibold text-[#f8fafc]">
                        {t(activeLandmark.title, lang)}
                      </h3>
                      <p className="mt-1 text-xs text-[#38bdf8]">
                        {t(activeLandmark.subtitle, lang)}
                      </p>
                      <p className="mt-4 max-w-prose text-sm leading-[1.8] text-[#cbd5e1]/90 sm:text-base">
                        {t(activeLandmark.description, lang)}
                      </p>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
