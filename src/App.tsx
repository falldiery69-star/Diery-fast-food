import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { InfoDrawer } from './components/InfoDrawer';
import { QuietFooter } from './components/QuietFooter';
import { ScrollVideoCanvas } from './components/ScrollVideoCanvas';
import { StorySections } from './components/StorySections';
import type { DrawerKind } from './data/chapters';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [activeDrawer, setActiveDrawer] = useState<DrawerKind>(null);
  const progressRef = useRef<number>(0);

  useEffect(() => {
    if (reducedMotion) {
      progressRef.current = 0;
      return;
    }

    const updateProgress = () => {
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const raw = window.scrollY / scrollable;
      progressRef.current = Math.max(0, Math.min(1, raw));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [reducedMotion]);

  const handleNavigateHome = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  const handleOpenDrawer = useCallback((kind: Exclude<DrawerKind, null>) => {
    setActiveDrawer(kind);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setActiveDrawer(null);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0D0A08] text-[#F6EFE4]">
      <a
        href="#accueil"
        onClick={(e) => {
          e.preventDefault();
          handleNavigateHome();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#A8241E] focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#F6EFE4]"
      >
        Aller au contenu principal
      </a>

      <Header onNavigateHome={handleNavigateHome} onOpenDrawer={handleOpenDrawer} />

      <ScrollVideoCanvas progressRef={progressRef} reducedMotion={reducedMotion} />

      <StorySections
        progressRef={progressRef}
        reducedMotion={reducedMotion}
        onOpenDrawer={handleOpenDrawer}
      />

      <QuietFooter onNavigateHome={handleNavigateHome} onOpenDrawer={handleOpenDrawer} />

      <InfoDrawer
        activeDrawer={activeDrawer}
        onClose={handleCloseDrawer}
        onSwitch={handleOpenDrawer}
        onBackToTop={handleNavigateHome}
      />
    </div>
  );
}
