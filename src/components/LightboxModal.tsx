import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import { PHOTO_CREDITS, UI_COPY } from '../data/content';
import type { GalleryPhoto, Language } from '../types';
import { getPhotoCredit, t } from '../utils/heritage';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  photo: GalleryPhoto | null;
  lang: Language;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({
  photo,
  lang,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: LightboxModalProps) {
  useEffect(() => {
    if (!photo) {
      return;
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onPrev();
      } else if (event.key === 'ArrowRight') {
        onNext();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [photo, onClose, onPrev, onNext]);

  const credit = photo ? getPhotoCredit(PHOTO_CREDITS, photo.file) : null;

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t(photo.title, lang)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#030508]/92 p-4 backdrop-blur-xl sm:p-8"
        >
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="liquid-glass relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl lg:flex-row"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t(UI_COPY.close, lang)}
              className="liquid-glass absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl text-[#f8fafc] transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Full-Resolution Real Photograph Area */}
            <div className="relative flex min-h-[42vh] flex-1 items-center justify-center bg-black/55 lg:min-h-[68vh]">
              <ResilientImage
                file={photo.file}
                alt={t(photo.title, lang)}
                priority
                className="max-h-[64vh] w-full object-contain lg:max-h-[86vh]"
              />

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label={lang === 'en' ? 'Previous photograph' : 'පෙර ඡායාරූපය'}
                    className="liquid-glass absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/20"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label={lang === 'en' ? 'Next photograph' : 'ඊළඟ ඡායාරූපය'}
                    className="liquid-glass absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/20"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Metadata & Real Attribution Panel */}
            <div className="flex w-full shrink-0 flex-col justify-between gap-6 overflow-y-auto border-t border-white/10 p-6 lg:w-[340px] lg:border-l lg:border-t-0 lg:p-8">
              <div>
                <p className="text-xs text-[#e6d5b8] tabular-nums">
                  {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  {photo.yearNote ? ` · ${photo.yearNote}` : ''}
                </p>
                <h3 className="font-display mt-3 text-2xl font-semibold text-[#f8fafc] sm:text-3xl">
                  {t(photo.title, lang)}
                </h3>
                <p className="mt-2 text-xs text-[#38bdf8]">{t(photo.location, lang)}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1]/90">
                  {t(photo.caption, lang)}
                </p>
              </div>

              {credit && (
                <dl className="space-y-2.5 border-t border-white/10 pt-5 text-xs">
                  <div>
                    <dt className="text-[#94a3b8]">
                      {lang === 'en' ? 'Photographer' : 'ඡායාරූප ශිල්පියා'}
                    </dt>
                    <dd className="mt-0.5 text-[#f1f5f9]">{credit.author}</dd>
                  </div>
                  <div>
                    <dt className="text-[#94a3b8]">
                      {lang === 'en' ? 'Licence' : 'බලපත්‍රය'}
                    </dt>
                    <dd className="mt-0.5 text-[#f1f5f9]">{credit.license}</dd>
                  </div>
                  {credit.sourceUrl && (
                    <div className="pt-2">
                      <a
                        href={credit.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#38bdf8] hover:underline"
                      >
                        <span>{t(UI_COPY.openSourceLabel, lang)}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </dl>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
