import type { DrawerKind } from '../data/chapters';

interface QuietFooterProps {
  onNavigateHome: () => void;
  onOpenDrawer: (kind: Exclude<DrawerKind, null>) => void;
}

export function QuietFooter({ onNavigateHome, onOpenDrawer }: QuietFooterProps) {
  return (
    <footer className="relative z-20 border-t border-[#F6EFE4]/12 bg-[#0D0A08] text-[#F6EFE4]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center md:px-10">
        <div className="flex flex-col gap-1">
          <span className="font-display text-lg font-medium tracking-[-0.02em] text-[#F6EFE4]">
            Diery Fast Food
          </span>
          <span className="text-xs text-[#D6C8B6]/80">
            © {new Date().getFullYear()} Diery Fast Food
          </span>
        </div>

        <nav aria-label="Liens de pied de page" className="flex flex-wrap items-center gap-6 text-sm text-[#D6C8B6]">
          <button
            type="button"
            onClick={onNavigateHome}
            className="cursor-pointer whitespace-nowrap transition-colors duration-200 hover:text-[#F6EFE4]"
          >
            Accueil
          </button>
          <button
            type="button"
            onClick={() => onOpenDrawer('carte')}
            className="cursor-pointer whitespace-nowrap transition-colors duration-200 hover:text-[#F6EFE4]"
          >
            La carte
          </button>
          <button
            type="button"
            onClick={() => onOpenDrawer('contact')}
            className="cursor-pointer whitespace-nowrap transition-colors duration-200 hover:text-[#F6EFE4]"
          >
            Contact
          </button>
        </nav>
      </div>
    </footer>
  );
}
