import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { DrawerKind } from '../data/chapters';

interface HeaderProps {
  onNavigateHome: () => void;
  onOpenDrawer: (kind: Exclude<DrawerKind, null>) => void;
}

export function Header({ onNavigateHome, onOpenDrawer }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateHome();
  };

  const handleOpen = (kind: Exclude<DrawerKind, null>) => {
    setMobileMenuOpen(false);
    onOpenDrawer(kind);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#0D0A08]/80 backdrop-blur-md border-b border-[#F6EFE4]/12'
          : 'bg-gradient-to-b from-[#0D0A08]/75 via-[#0D0A08]/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Wordmark */}
        <a
          href="#accueil"
          onClick={handleHomeClick}
          className="font-display text-lg md:text-[1.35rem] font-medium tracking-[-0.02em] text-[#F6EFE4] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-85"
        >
          Diery Fast Food
        </a>

        {/* Zone 2: Primary navigation */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-8">
          <a
            href="#accueil"
            onClick={handleHomeClick}
            className="text-sm font-medium text-[#F6EFE4]/90 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F6EFE4] underline-offset-8 decoration-[#D99A38] hover:underline"
          >
            Accueil
          </a>
          <button
            type="button"
            onClick={() => handleOpen('carte')}
            className="cursor-pointer text-sm font-medium text-[#F6EFE4]/90 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F6EFE4] underline-offset-8 decoration-[#D99A38] hover:underline"
          >
            La carte
          </button>
          <button
            type="button"
            onClick={() => handleOpen('contact')}
            className="cursor-pointer text-sm font-medium text-[#F6EFE4]/90 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F6EFE4] underline-offset-8 decoration-[#D99A38] hover:underline"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single action / Mobile menu trigger */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleOpen('carte')}
            className="hidden md:inline-flex cursor-pointer items-center justify-center rounded-full bg-[#A8241E] px-5 py-2.5 text-sm font-medium text-[#F6EFE4] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#8C1C17]"
          >
            Découvrir la carte
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="menu-mobile"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex md:hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#F6EFE4] transition-colors duration-200 hover:bg-[#F6EFE4]/10"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="md:hidden border-t border-[#F6EFE4]/12 bg-[#0D0A08]/95 px-6 pb-6 pt-3 backdrop-blur-lg"
        >
          <div className="flex flex-col">
            <a
              href="#accueil"
              onClick={handleHomeClick}
              className="flex min-h-12 items-center border-b border-[#F6EFE4]/10 text-base font-medium text-[#F6EFE4]"
            >
              Accueil
            </a>
            <button
              type="button"
              onClick={() => handleOpen('carte')}
              className="flex min-h-12 cursor-pointer items-center border-b border-[#F6EFE4]/10 text-left text-base font-medium text-[#F6EFE4]"
            >
              La carte
            </button>
            <button
              type="button"
              onClick={() => handleOpen('contact')}
              className="flex min-h-12 cursor-pointer items-center border-b border-[#F6EFE4]/10 text-left text-base font-medium text-[#F6EFE4]"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => handleOpen('carte')}
              className="mt-5 flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-[#A8241E] px-6 py-3 text-sm font-medium text-[#F6EFE4] transition-colors duration-200 hover:bg-[#8C1C17]"
            >
              Découvrir la carte
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
