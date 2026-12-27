import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { UI_COPY } from '../data/content';
import type { Language } from '../types';
import { t } from '../utils/heritage';

interface LoadingScreenProps {
  visible: boolean;
  lang: Language;
  onDismiss: () => void;
}

export function LoadingScreen({ visible, lang, onDismiss }: LoadingScreenProps) {
  useEffect(() => {
    if (!visible) {
      return;
    }
    const timer = window.setTimeout(onDismiss, 1050);
    return () => window.clearTimeout(timer);
  }, [visible, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={t(UI_COPY.loadingLabel, lang)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          onClick={onDismiss}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#06090e] px-6 text-center"
        >
          <div className="arch-light-sweep pointer-events-none absolute inset-0" />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center gap-4"
          >
            <p className="text-xs tracking-[0.26em] text-[#e6d5b8]/75 tabular-nums">
              6.0260° N · 80.2170° E
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-[0.06em] text-[#f8fafc] sm:text-6xl">
              {t(UI_COPY.heroTitle, lang)}
            </h1>
            <p className="text-sm text-[#cbd5e1]/85">{t(UI_COPY.heroSubtitleSi, lang)}</p>
            <div className="mt-4 h-[1px] w-44 overflow-hidden bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#e6d5b8] via-white to-[#38bdf8]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
