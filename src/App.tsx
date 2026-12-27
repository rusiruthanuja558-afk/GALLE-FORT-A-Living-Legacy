import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import { AboutAndHistory } from './components/AboutAndHistory';
import { ArchitectureAndLandmarks } from './components/ArchitectureAndLandmarks';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { LoadingScreen } from './components/LoadingScreen';
import { MonumentSpotlights } from './components/MonumentSpotlights';
import { TourismAndContact } from './components/TourismAndContact';
import { GALLERY_PHOTOS, SECTION_LINKS } from './data/content';
import type { GalleryPhoto, Language } from './types';
import { getAdjacentIndex } from './utils/heritage';

gsap.registerPlugin(ScrollTrigger);

function getInitialLoadingState(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') !== '1';
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [lang, setLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showLoader, setShowLoader] = useState<boolean>(getInitialLoadingState);
  const [lightboxState, setLightboxState] = useState<{
    list: GalleryPhoto[];
    index: number;
  } | null>(null);

  // Sync <html lang> so Sinhala typography engages cleanly
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Track active section in header navigation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    SECTION_LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  // GSAP scroll reveals and subtle parallax motion (respecting prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        gsap.from(el, {
          y: 26,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.parallax-media').forEach((el) => {
        gsap.to(el, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveSection(sectionId);
  }, []);

  const handleSelectPhoto = useCallback(
    (photo: GalleryPhoto, list: GalleryPhoto[]) => {
      const idx = list.findIndex((item) => item.id === photo.id);
      setLightboxState({ list, index: idx >= 0 ? idx : 0 });
    },
    [],
  );

  const handleInspectPhotoByFile = useCallback((file: string) => {
    const idx = GALLERY_PHOTOS.findIndex((item) => item.file === file);
    if (idx >= 0) {
      setLightboxState({ list: GALLERY_PHOTOS, index: idx });
    }
  }, []);

  const handleLightboxClose = useCallback(() => {
    setLightboxState(null);
  }, []);

  const handleLightboxPrev = useCallback(() => {
    setLightboxState((prev) =>
      prev
        ? { ...prev, index: getAdjacentIndex(prev.index, prev.list.length, -1) }
        : null,
    );
  }, []);

  const handleLightboxNext = useCallback(() => {
    setLightboxState((prev) =>
      prev
        ? { ...prev, index: getAdjacentIndex(prev.index, prev.list.length, 1) }
        : null,
    );
  }, []);

  const activeLightboxPhoto = lightboxState
    ? lightboxState.list[lightboxState.index] ?? null
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        className="min-h-screen w-full overflow-x-clip bg-[#06090e] text-[#f5f3ef]"
        data-lang={lang}
      >
        <LoadingScreen
          visible={showLoader}
          lang={lang}
          onDismiss={() => setShowLoader(false)}
        />

        <Header
          lang={lang}
          activeSection={activeSection}
          onLanguageChange={setLang}
          onNavigate={handleNavigate}
        />

        <main>
          <HeroSection lang={lang} onNavigate={handleNavigate} />
          <AboutAndHistory lang={lang} />
          <ArchitectureAndLandmarks
            lang={lang}
            onInspectPhoto={handleInspectPhotoByFile}
          />
          <MonumentSpotlights
            lang={lang}
            onInspectPhoto={handleInspectPhotoByFile}
          />
          <GallerySection lang={lang} onSelectPhoto={handleSelectPhoto} />
          <TourismAndContact lang={lang} onNavigate={handleNavigate} />
        </main>

        <LightboxModal
          photo={activeLightboxPhoto}
          lang={lang}
          index={lightboxState?.index ?? 0}
          total={lightboxState?.list.length ?? 0}
          onClose={handleLightboxClose}
          onPrev={handleLightboxPrev}
          onNext={handleLightboxNext}
        />
      </div>
    </MotionConfig>
  );
}
