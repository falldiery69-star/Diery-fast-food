import { useEffect, useRef } from 'react';
import { ArrowUp, X } from 'lucide-react';
import type { DrawerKind } from '../data/chapters';

interface InfoDrawerProps {
  activeDrawer: DrawerKind;
  onClose: () => void;
  onSwitch: (kind: Exclude<DrawerKind, null>) => void;
  onBackToTop: () => void;
}

export function InfoDrawer({ activeDrawer, onClose, onSwitch, onBackToTop }: InfoDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeDrawer) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDrawer, onClose]);

  if (!activeDrawer) return null;

  const isCarte = activeDrawer === 'carte';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Fermer la fenêtre"
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-[#0D0A08]/80 backdrop-blur-sm transition-opacity duration-200"
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-[#F6EFE4]/15 bg-[#15100C] p-7 sm:p-10 text-[#F6EFE4] shadow-2xl">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-[#D99A38]">
              {isCarte ? 'Diery Fast Food · La carte' : 'Diery Fast Food · Contact'}
            </p>
            <h2
              id="drawer-title"
              className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F6EFE4] text-balance"
            >
              {isCarte ? 'La carte arrive bientôt en ligne.' : 'Nous trouver.'}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#F6EFE4]/15 text-[#F6EFE4]/85 transition-colors duration-200 hover:bg-[#F6EFE4]/10 hover:text-[#F6EFE4]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 h-px w-full bg-[#F6EFE4]/12" aria-hidden="true" />

        {isCarte ? (
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#D6C8B6]">
            <p>
              La sélection complète et les tarifs de Diery Fast Food seront publiés ici très prochainement.
            </p>
            <p>
              Aucune recette ni aucun tarif n’est encore affiché en ligne afin de vous garantir des informations exactes et à jour.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#D6C8B6]">
            <p>
              L’adresse, les horaires d’ouverture et les coordonnées directes de Diery Fast Food seront ajoutés à cette page dès qu’ils seront confirmés.
            </p>
            <p>
              Revenez très vite pour préparer votre prochaine visite.
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => onSwitch(isCarte ? 'contact' : 'carte')}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-[#A8241E] px-6 py-2.5 text-sm font-medium text-[#F6EFE4] whitespace-nowrap transition-colors duration-200 hover:bg-[#8C1C17]"
          >
            {isCarte ? 'Nous trouver' : 'Découvrir la carte'}
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onBackToTop();
            }}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 px-3 py-2 text-sm font-medium text-[#F6EFE4]/85 whitespace-nowrap transition-colors duration-200 hover:text-[#D99A38]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>Revenir au début</span>
          </button>
        </div>
      </div>
    </div>
  );
}
