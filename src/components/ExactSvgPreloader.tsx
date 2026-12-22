import React, { useCallback, useEffect, useRef, useState } from 'react';
import covaiLogo from '@/assets/covai-logo.png';

interface ExactSvgPreloaderProps {
  onComplete?: () => void;
  autoExitDelay?: number;
}

const REVEAL_AND_PULSE_MS = 1500; // 450ms reveal + 800ms pulse + 250ms hold
const EXIT_DURATION_MS = 450;

export const ExactSvgPreloader: React.FC<ExactSvgPreloaderProps> = ({
  onComplete,
  autoExitDelay = 3.2,
}) => {
  const [isExiting, setIsExiting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const isExitingRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const triggerExit = useCallback(() => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    setIsExiting(true);
  }, []);

  useEffect(() => {
    if (!isExiting) return;
    const completeTimer = window.setTimeout(() => {
      onCompleteRef.current?.();
    }, EXIT_DURATION_MS);

    return () => window.clearTimeout(completeTimer);
  }, [isExiting]);

  useEffect(() => {
    let minSequenceDone = false;
    let pageReady = document.readyState === 'complete';

    const tryFinish = () => {
      if (minSequenceDone && pageReady) {
        triggerExit();
      }
    };

    const handleLoad = () => {
      pageReady = true;
      tryFinish();
    };

    if (!pageReady) {
      window.addEventListener('load', handleLoad, { once: true });
    }

    const sequenceDelay = prefersReducedMotion ? 450 : REVEAL_AND_PULSE_MS;
    const sequenceTimer = window.setTimeout(() => {
      minSequenceDone = true;
      tryFinish();
    }, sequenceDelay);

    // Fallback guard so the preloader never blocks rendering indefinitely
    const maxDelayMs = Math.max(REVEAL_AND_PULSE_MS, autoExitDelay * 1000);
    const safetyTimer = window.setTimeout(() => {
      triggerExit();
    }, maxDelayMs);

    return () => {
      window.removeEventListener('load', handleLoad);
      window.clearTimeout(sequenceTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [autoExitDelay, prefersReducedMotion, triggerExit]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-primary-bg)] overflow-hidden select-none transition-opacity ease-out ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ transitionDuration: `${EXIT_DURATION_MS}ms` }}
      aria-label="Covai Airconditioners loading"
      role="status"
    >
      <style>{`
        @keyframes covaiLogoPulseSequence {
          0% {
            opacity: 0;
            transform: scale(0.88);
          }
          30% {
            opacity: 1;
            transform: scale(1);
          }
          57% {
            opacity: 1;
            transform: scale(1.06);
          }
          83% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes covaiLogoFadeReduced {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        .covai-preloader-logo {
          animation: covaiLogoPulseSequence 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          will-change: transform, opacity;
        }

        @media (prefers-reduced-motion: reduce) {
          .covai-preloader-logo {
            animation: covaiLogoFadeReduced 0.35s ease-out forwards;
            will-change: opacity;
          }
        }
      `}</style>

      <img
        src={covaiLogo}
        alt="Covai Airconditioners"
        className="covai-preloader-logo w-[130px] sm:w-[150px] md:w-[168px] h-auto object-contain select-none"
        decoding="sync"
        loading="eager"
      />
    </div>
  );
};

export default ExactSvgPreloader;
