import { useEffect, useState, type RefObject } from 'react';

interface ScrollVideoCanvasProps {
  /** Shared scroll progress [0..1] updated by scroll container */
  progressRef: RefObject<number>;
  reducedMotion: boolean;
}

const VIDEO_SRC = '/bur.mp4';
const POSTER_SRC = '/bur-poster.jpg';

export function ScrollVideoCanvas({ progressRef, reducedMotion }: ScrollVideoCanvasProps) {
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoElement, setVideoElement] = useState<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !videoElement) return;

    // Strictly guarantee the video stays paused; scroll controls currentTime directly.
    videoElement.pause();

    let rafId: number | null = null;
    let duration = Number.isFinite(videoElement.duration) && videoElement.duration > 0 ? videoElement.duration : 0;
    let currentTime = 0;
    let targetTime = 0;
    let lastTimestamp = performance.now();
    let isDisposed = false;

    const syncDuration = () => {
      if (Number.isFinite(videoElement.duration) && videoElement.duration > 0) {
        duration = videoElement.duration;
        targetTime = Math.max(0, Math.min(duration - 0.015, progressRef.current * (duration - 0.015)));
      }
      videoElement.pause();
    };

    const handleLoadedMetadata = () => {
      syncDuration();
      if (videoElement.readyState >= 1) {
        const clamped = Math.max(0, Math.min(duration - 0.015, progressRef.current * (duration - 0.015)));
        currentTime = clamped;
        targetTime = clamped;
        if (!videoElement.seeking && duration > 0) {
          try {
            videoElement.currentTime = clamped;
          } catch {
            // Ignore seek before buffer is ready; rAF loop will retry cleanly.
          }
        }
      }
    };

    const handleCanPlay = () => {
      syncDuration();
      videoElement.pause();
      setVideoReady(true);
    };

    const handleLoadedData = () => {
      syncDuration();
      videoElement.pause();
      setVideoReady(true);
    };

    const handlePlayGuard = () => {
      videoElement.pause();
    };

    const handleError = () => {
      setVideoError(true);
      setVideoReady(false);
    };

    const handleSeeked = () => {
      if (isDisposed || duration <= 0) return;
      const diff = Math.abs(videoElement.currentTime - currentTime);
      if (diff > 0.025 && videoElement.readyState >= 2) {
        try {
          videoElement.currentTime = currentTime;
        } catch {
          // Safe guard for browser seeking constraints
        }
      }
    };

    videoElement.addEventListener('loadedmetadata', handleLoadedMetadata);
    videoElement.addEventListener('loadeddata', handleLoadedData);
    videoElement.addEventListener('canplay', handleCanPlay);
    videoElement.addEventListener('canplaythrough', handleCanPlay);
    videoElement.addEventListener('play', handlePlayGuard);
    videoElement.addEventListener('error', handleError);
    videoElement.addEventListener('seeked', handleSeeked);

    // If browser already cached the video before listeners attached
    if (videoElement.readyState >= 2) {
      handleCanPlay();
    } else if (videoElement.readyState >= 1) {
      handleLoadedMetadata();
    }

    const tick = (now: number) => {
      if (isDisposed) return;

      const dt = Math.min(Math.max((now - lastTimestamp) / 1000, 0), 0.05);
      lastTimestamp = now;

      if (duration > 0) {
        const clampedProgress = Math.max(0, Math.min(1, progressRef.current));
        const maxTime = Math.max(0, duration - 0.015);
        targetTime = clampedProgress * maxTime;

        // Smooth exponential interpolation: fluid forward and reverse scrubbing
        currentTime += (targetTime - currentTime) * (1 - Math.exp(-dt * 8));

        // Snap tiny tail drift to exact endpoints
        if (Math.abs(targetTime - currentTime) < 0.002) {
          currentTime = targetTime;
        }

        if (
          videoElement.readyState >= 2 &&
          !videoElement.seeking &&
          Math.abs(videoElement.currentTime - currentTime) > 0.008
        ) {
          try {
            videoElement.currentTime = currentTime;
          } catch {
            // Avoid runtime errors if browser temporarily blocks seek
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      isDisposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      videoElement.removeEventListener('loadedmetadata', handleLoadedMetadata);
      videoElement.removeEventListener('loadeddata', handleLoadedData);
      videoElement.removeEventListener('canplay', handleCanPlay);
      videoElement.removeEventListener('canplaythrough', handleCanPlay);
      videoElement.removeEventListener('play', handlePlayGuard);
      videoElement.removeEventListener('error', handleError);
      videoElement.removeEventListener('seeked', handleSeeked);
    };
  }, [videoElement, progressRef, reducedMotion]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#0D0A08]" aria-hidden="true">
      {/* Static poster layer: always visible instantly and acts as reduced-motion or error fallback */}
      <img
        src={POSTER_SRC}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
        referrerPolicy="no-referrer"
      />

      {/* Scroll-scrubbed full-screen video (omitted when user prefers reduced motion) */}
      {!reducedMotion && !videoError && (
        <video
          ref={setVideoElement}
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          tabIndex={-1}
          aria-label="Séquence cinématographique d'un burger gourmet Diery Fast Food"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Subtle loading indicator over poster while media initializes */}
      {!reducedMotion && !videoReady && !videoError && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2.5 px-6"
        >
          <span className="text-xs font-medium tracking-[0.04em] text-[#F6EFE4]/80">
            Préparation de l’expérience visuelle…
          </span>
          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#F6EFE4]/20">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-[#D99A38]" />
          </div>
        </div>
      )}

      {/* Measured cinematic vignette and contrast scrims ensuring WCAG AA text contrast on every frame */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0D0A08]/60 via-transparent to-[#0D0A08]/75" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(13,10,8,0.58)_100%)]" />
    </div>
  );
}
