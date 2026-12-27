import { useMemo, useState } from 'react';
import { Expand, Pause, Play } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_PHOTOS, UI_COPY } from '../data/content';
import type { GalleryCategory, GalleryPhoto, Language } from '../types';
import { filterGalleryPhotos, splitIntoMarqueeTracks, t } from '../utils/heritage';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  lang: Language;
  onSelectPhoto: (photo: GalleryPhoto, list: GalleryPhoto[]) => void;
}

export function GallerySection({ lang, onSelectPhoto }: GallerySectionProps) {
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [paused, setPaused] = useState(false);

  const filteredPhotos = useMemo(
    () => filterGalleryPhotos(GALLERY_PHOTOS, category),
    [category],
  );

  const { topTrack, bottomTrack } = useMemo(
    () => splitIntoMarqueeTracks(GALLERY_PHOTOS),
    [],
  );

  const renderMarqueeCard = (photo: GalleryPhoto, cloneKey: string) => (
    <button
      key={`${photo.id}-${cloneKey}`}
      type="button"
      onClick={() => onSelectPhoto(photo, GALLERY_PHOTOS)}
      className="group relative mr-5 h-[260px] w-[360px] shrink-0 overflow-hidden rounded-3xl border border-white/14 bg-[#0b121c] text-left transition-transform duration-500 hover:scale-[1.02] sm:h-[300px] sm:w-[440px]"
    >
      <ResilientImage
        file={photo.file}
        alt={t(photo.title, lang)}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#06090e]/88 via-[#06090e]/18 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="liquid-glass absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl text-white/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <Expand className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-[11px] tracking-wide text-[#e6d5b8] tabular-nums">
          {t(photo.location, lang)}
          {photo.yearNote ? ` · ${photo.yearNote}` : ''}
        </p>
        <h3 className="font-display mt-1 text-xl font-semibold text-[#f8fafc] leading-snug">
          {t(photo.title, lang)}
        </h3>
      </div>
    </button>
  );

  return (
    <section
      id="gallery"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="reveal-section flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#e6d5b8] tabular-nums">
              {t(UI_COPY.galleryKicker, lang)}
            </p>
            <h2 className="font-display mt-4 text-balance text-3xl font-semibold leading-tight text-[#f8fafc] sm:text-5xl">
              {t(UI_COPY.galleryHeading, lang)}
            </h2>
            <p className="mt-4 text-sm leading-[1.8] text-[#cbd5e1]/85 sm:text-base">
              {t(UI_COPY.galleryLead, lang)}
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#94a3b8]">
            <span className="tabular-nums">
              {filteredPhotos.length}{' '}
              {lang === 'en' ? 'verified frames' : 'සැබෑ ඡායාරූප'}
            </span>
            {category === 'all' && (
              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-pressed={paused}
                className="liquid-glass inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 text-xs font-medium text-[#f8fafc] hover:border-[#38bdf8]/40"
              >
                {paused ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Resume Motion' : 'චලනය අරඹන්න'}</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Pause Motion' : 'චලනය නවත්වන්න'}</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Gallery category filter"
          className="mt-9 flex gap-2 overflow-x-auto pb-2"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat.id)}
                className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-xl border px-4 text-xs font-medium transition-all sm:text-sm ${
                  active
                    ? 'border-[#e6d5b8]/60 bg-[#f8fafc] text-[#06090e]'
                    : 'border-white/12 bg-white/[0.03] text-[#cbd5e1] hover:border-white/25 hover:text-white'
                }`}
              >
                {t(cat.label, lang)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Alternating Infinite Horizontal Marquee Tracks when showing All */}
      {category === 'all' ? (
        <div className="marquee-viewport mt-10 flex flex-col gap-6 overflow-hidden">
          <div
            className="marquee-track-left"
            style={{ animationPlayState: paused ? 'paused' : undefined }}
          >
            {[...topTrack, ...topTrack].map((photo, index) =>
              renderMarqueeCard(photo, `top-${index}`),
            )}
          </div>
          <div
            className="marquee-track-right"
            style={{ animationPlayState: paused ? 'paused' : undefined }}
          >
            {[...bottomTrack, ...bottomTrack].map((photo, index) =>
              renderMarqueeCard(photo, `bot-${index}`),
            )}
          </div>
        </div>
      ) : (
        /* Refined Responsive Grid for Filtered View */
        <div className="mx-auto mt-10 max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectPhoto(photo, filteredPhotos)}
                className="group liquid-glass-card overflow-hidden rounded-3xl p-2 text-left"
              >
                <div className="relative aspect-[16/11] overflow-hidden rounded-[20px]">
                  <ResilientImage
                    file={photo.file}
                    alt={t(photo.title, lang)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] text-[#e6d5b8] tabular-nums">
                    {t(photo.location, lang)}
                    {photo.yearNote ? ` · ${photo.yearNote}` : ''}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-semibold text-[#f8fafc]">
                    {t(photo.title, lang)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#cbd5e1]/80">
                    {t(photo.caption, lang)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mx-auto mt-8 max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <p className="text-xs text-[#94a3b8]">
          {t(UI_COPY.galleryAttributionNote, lang)}
        </p>
      </div>
    </section>
  );
}
