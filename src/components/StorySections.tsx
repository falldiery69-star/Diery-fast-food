import { useEffect, useRef, type RefObject } from 'react';
import { ChevronDown } from 'lucide-react';
import { STORY_CHAPTERS, type DrawerKind, type StoryChapter } from '../data/chapters';

interface StorySectionsProps {
  progressRef: RefObject<number>;
  reducedMotion: boolean;
  onOpenDrawer: (kind: Exclude<DrawerKind, null>) => void;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function computeChapterVisuals(progress: number, range: [number, number, number, number]) {
  const [enterStart, peakStart, peakEnd, exitEnd] = range;

  let opacity = 0;
  let offsetY = 0;

  if (progress < enterStart) {
    opacity = 0;
    offsetY = 26;
  } else if (progress < peakStart) {
    const t = clamp01((progress - enterStart) / Math.max(0.0001, peakStart - enterStart));
    const eased = 1 - Math.pow(1 - t, 3);
    opacity = eased;
    offsetY = (1 - eased) * 26;
  } else if (progress <= peakEnd) {
    opacity = 1;
    offsetY = 0;
  } else if (progress < exitEnd) {
    const t = clamp01((progress - peakEnd) / Math.max(0.0001, exitEnd - peakEnd));
    const eased = t * t * (3 - 2 * t);
    opacity = 1 - eased;
    offsetY = -eased * 22;
  } else {
    opacity = 0;
    offsetY = -22;
  }

  return { opacity, offsetY };
}

function getAlignmentClasses(align: StoryChapter['align']) {
  switch (align) {
    case 'left':
      return {
        outer: 'items-end md:items-center justify-start pb-20 md:pb-0',
        inner: 'max-w-xl text-left',
        scrim:
          'bg-gradient-to-t md:bg-gradient-to-r from-[#0D0A08]/88 via-[#0D0A08]/55 to-transparent',
      };
    case 'right':
      return {
        outer: 'items-end md:items-center justify-start md:justify-end pb-20 md:pb-0',
        inner: 'max-w-xl text-left md:text-right md:ml-auto',
        scrim:
          'bg-gradient-to-t md:bg-gradient-to-l from-[#0D0A08]/88 via-[#0D0A08]/55 to-transparent',
      };
    case 'bottom-left':
      return {
        outer: 'items-end justify-start pb-20 md:pb-24',
        inner: 'max-w-xl text-left',
        scrim: 'bg-gradient-to-t from-[#0D0A08]/88 via-[#0D0A08]/45 to-transparent',
      };
    case 'center':
      return {
        outer: 'items-end justify-center pb-44 sm:pb-36 md:pb-40',
        inner: 'max-w-2xl text-center mx-auto',
        scrim: 'bg-gradient-to-t from-[#0D0A08]/92 via-[#0D0A08]/48 to-transparent',
      };
  }
}

export function StorySections({ progressRef, reducedMotion, onOpenDrawer }: StorySectionsProps) {
  const layerRefs = useRef<(HTMLElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const chapterIndexRef = useRef<HTMLSpanElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId: number | null = null;
    let lastActiveIndex = '01';

    const update = () => {
      const p = clamp01(progressRef.current);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleY(${Math.max(0.04, p)})`;
      }

      if (scrollHintRef.current) {
        const hintOpacity = clamp01(1 - p / 0.08);
        scrollHintRef.current.style.opacity = String(hintOpacity);
        scrollHintRef.current.style.transform = `translate3d(0, ${(1 - hintOpacity) * 10}px, 0)`;
      }

      let bestOpacity = -1;
      let bestLabel = lastActiveIndex;

      STORY_CHAPTERS.forEach((chapter, index) => {
        const el = layerRefs.current[index];
        if (!el) return;

        const { opacity, offsetY } = computeChapterVisuals(p, chapter.range);
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;

        const isInteractive = opacity > 0.25;
        el.style.pointerEvents = isInteractive ? 'auto' : 'none';
        el.setAttribute('aria-hidden', isInteractive ? 'false' : 'true');

        if (opacity > bestOpacity) {
          bestOpacity = opacity;
          bestLabel = chapter.indexLabel;
        }
      });

      if (bestLabel !== lastActiveIndex && chapterIndexRef.current) {
        lastActiveIndex = bestLabel;
        chapterIndexRef.current.textContent = bestLabel;
      }

      rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [progressRef, reducedMotion]);

  if (reducedMotion) {
    return (
      <main className="relative z-10 pt-20">
        {STORY_CHAPTERS.map((chapter) => {
          const HeadingTag = chapter.isHero ? 'h1' : 'h2';
          const isCenter = chapter.align === 'center';
          return (
            <section
              key={chapter.id}
              id={chapter.id}
              className="relative flex min-h-[75svh] items-center border-b border-[#F6EFE4]/10 bg-[#0D0A08]/60 px-6 py-24 md:px-10"
            >
              <div className={`mx-auto w-full max-w-7xl ${isCenter ? 'text-center' : 'text-left'}`}>
                <div className={isCenter ? 'mx-auto max-w-2xl' : 'max-w-xl'}>
                  <p className="text-xs font-medium tracking-[0.06em] text-[#D99A38]">
                    {chapter.kicker}
                  </p>
                  <HeadingTag className="mt-4 font-display text-[clamp(2.3rem,5vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#F6EFE4] text-balance text-shadow-cinematic">
                    {chapter.headline}
                  </HeadingTag>
                  <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#E9DDD0] text-shadow-cinematic">
                    {chapter.body}
                  </p>

                  {chapter.isFinale && (
                    <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-5">
                      <button
                        type="button"
                        onClick={() => onOpenDrawer('carte')}
                        className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-[#A8241E] px-8 py-3.5 text-sm font-medium text-[#F6EFE4] whitespace-nowrap transition-colors duration-200 hover:bg-[#8C1C17]"
                      >
                        Découvrir la carte
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenDrawer('contact')}
                        className="inline-flex min-h-11 cursor-pointer items-center justify-center px-2 py-2 text-sm font-medium text-[#F6EFE4] underline underline-offset-8 decoration-[#D99A38] whitespace-nowrap transition-colors duration-200 hover:text-[#D99A38]"
                      >
                        Nous trouver
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </main>
    );
  }

  return (
    <main className="relative z-10">
      {/* Scrollable track providing smooth timeline travel across all 5 chapters */}
      <div className="relative h-[520vh] w-full" aria-label="Séquence cinématographique Diery Fast Food">
        {/* Semantic invisible anchor stops aligned to each chapter peak for anchor links */}
        <span id="accueil" className="absolute top-0 left-0 h-px w-px" aria-hidden="true" />
        <span id="caractere" className="absolute top-[27%] left-0 h-px w-px" aria-hidden="true" />
        <span id="bouchee" className="absolute top-[49%] left-0 h-px w-px" aria-hidden="true" />
        <span id="pause" className="absolute top-[70%] left-0 h-px w-px" aria-hidden="true" />
        <span id="regale" className="absolute top-[95%] left-0 h-px w-px" aria-hidden="true" />

        {/* Fixed stage hosting the 5 synchronized copy layers */}
        <div className="pointer-events-none fixed inset-0 z-10">
          {STORY_CHAPTERS.map((chapter, index) => {
            const alignStyles = getAlignmentClasses(chapter.align);
            const HeadingTag = chapter.isHero ? 'h1' : 'h2';

            return (
              <section
                key={chapter.id}
                ref={(node) => {
                  layerRefs.current[index] = node;
                }}
                aria-hidden={index === 0 ? 'false' : 'true'}
                style={{
                  opacity: index === 0 ? 1 : 0,
                  transform: 'translate3d(0, 0, 0)',
                  willChange: 'opacity, transform',
                }}
                className={`absolute inset-0 flex ${alignStyles.outer}`}
              >
                {/* Directional localized scrim for effortless legibility on every frame */}
                <div className={`pointer-events-none absolute inset-0 ${alignStyles.scrim}`} aria-hidden="true" />

                <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
                  <div className={alignStyles.inner}>
                    <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#E6B86A] text-shadow-cinematic">
                      {chapter.kicker}
                    </p>

                    <HeadingTag className="mt-3 sm:mt-4 font-display text-[clamp(2.35rem,5.2vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.028em] text-[#F6EFE4] text-balance text-shadow-cinematic">
                      {chapter.headline}
                    </HeadingTag>

                    <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg leading-relaxed text-[#F1E6D6] text-shadow-cinematic">
                      {chapter.body}
                    </p>

                    {chapter.isFinale && (
                      <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
                        <button
                          type="button"
                          onClick={() => onOpenDrawer('carte')}
                          className="inline-flex min-h-12 w-full sm:w-auto cursor-pointer items-center justify-center rounded-full bg-[#A8241E] px-8 py-3.5 text-sm sm:text-[15px] font-medium text-[#F6EFE4] whitespace-nowrap shadow-lg shadow-[#0D0A08]/40 transition-colors duration-200 hover:bg-[#8C1C17]"
                        >
                          Découvrir la carte
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenDrawer('contact')}
                          className="inline-flex min-h-11 cursor-pointer items-center justify-center px-2 py-2 text-sm sm:text-[15px] font-medium text-[#F6EFE4] underline underline-offset-8 decoration-[#D99A38] whitespace-nowrap text-shadow-cinematic transition-colors duration-200 hover:text-[#E6B86A]"
                        >
                          Nous trouver
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}

          {/* Minimal scroll prompt shown only on opening frame */}
          <div
            ref={scrollHintRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-6 md:bottom-8 flex flex-col items-center gap-1.5 text-[#F6EFE4]/80"
          >
            <span className="text-xs font-medium tracking-[0.06em] text-shadow-cinematic">
              Faites défiler
            </span>
            <ChevronDown className="h-4 w-4 text-[#D99A38]" />
          </div>

          {/* Quiet right-edge vertical progress hairline (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed right-6 lg:right-8 top-1/2 hidden md:flex -translate-y-1/2 flex-col items-center gap-3"
          >
            <span
              ref={chapterIndexRef}
              className="text-[11px] font-medium tabular-nums tracking-[0.06em] text-[#F6EFE4]/80"
            >
              01
            </span>
            <div className="relative h-28 w-[2px] overflow-hidden rounded-full bg-[#F6EFE4]/18">
              <div
                ref={progressBarRef}
                style={{ transform: 'scaleY(0.04)', transformOrigin: 'top center' }}
                className="h-full w-full bg-[#D99A38]"
              />
            </div>
            <span className="text-[11px] font-medium tabular-nums tracking-[0.06em] text-[#F6EFE4]/45">
              05
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
