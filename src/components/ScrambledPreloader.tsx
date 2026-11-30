import React, { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrambledText } from '@/components/ScrambledText/ScrambledText';

interface ScrambledPreloaderProps {
  onComplete?: () => void;
  autoExitDelay?: number;
}

export const ScrambledPreloader: React.FC<ScrambledPreloaderProps> = ({
  onComplete,
  autoExitDelay = 2.8,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const brandWrapperRef = useRef<HTMLDivElement>(null);
  const isExitingRef = useRef(false);

  const handleExit = useCallback(() => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;

    // Set pointer-events to none immediately so user cannot double-click
    if (containerRef.current) {
      containerRef.current.style.pointerEvents = 'none';
    }

    const exitTl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });

    // Phase 1: Brand text dissolves with gentle upward float and subtle scale
    if (brandWrapperRef.current) {
      exitTl.to(brandWrapperRef.current, {
        opacity: 0,
        y: -18,
        scale: 0.98,
        filter: 'blur(4px)',
        duration: 0.65,
        ease: 'power3.inOut',
      });
    }

    // Phase 2: White background curtain smoothly dissolves over 0.75s (overlapping Phase 1)
    if (containerRef.current) {
      exitTl.to(
        containerRef.current,
        {
          opacity: 0,
          duration: 0.75,
          ease: 'power2.inOut',
        },
        '-=0.35'
      );
    }
  }, [onComplete]);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const timer = setTimeout(() => {
        handleExit();
      }, 700);
      return () => clearTimeout(timer);
    }

    // Hold the decoded logo in full view before triggering the smooth exit
    const autoExitTimer = setTimeout(() => {
      handleExit();
    }, autoExitDelay * 1000);

    return () => {
      clearTimeout(autoExitTimer);
    };
  }, [autoExitDelay, handleExit]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white select-none overflow-hidden cursor-pointer"
      style={{
        backgroundColor: '#FFFFFF',
        willChange: 'opacity',
      }}
      onClick={handleExit}
      title="Click anywhere to enter"
      aria-label="Covai Air Conditioners Loading"
      role="status"
    >
      {/* Pure, Centered Brand Lockup with Silky Smooth Dissolve Target */}
      <div
        ref={brandWrapperRef}
        className="relative z-10 flex flex-col items-center justify-center px-4 max-w-5xl mx-auto text-center will-change-transform"
      >
        {/* 1. Main COVAI Wordmark in Bold Black (#111827) with Vivid Industrial Red (#D71920) Scramble Color */}
        <div className="overflow-visible py-2">
          <ScrambledText
            className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black uppercase tracking-tight leading-none"
            color="#111827"
            scrambleColor="#D71920"
            scrambleChars="!@#$%^&*()_+-=[]{}|;:,.<>?/~01"
            radius={140}
            duration={1.3}
            speed={0.65}
            effect="scramble"
            clickBurst={true}
            intro={true}
            style={{
              fontFamily:
                '"Inter", "Montserrat", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              letterSpacing: '0.08em',
              fontWeight: 900,
            }}
          >
            COVAI
          </ScrambledText>
        </div>

        {/* 2. Brand Descriptor: AIR CONDITIONERS in Industrial Red (#D71920) with Wide Tracking */}
        <div className="mt-2 sm:mt-4 md:mt-6 overflow-visible">
          <ScrambledText
            className="text-xs sm:text-sm md:text-base lg:text-lg font-bold uppercase tracking-[0.38em] sm:tracking-[0.45em]"
            color="#D71920"
            scrambleColor="#111827"
            scrambleChars=".:;_-+~#*&"
            radius={100}
            duration={1.5}
            speed={0.5}
            effect="scramble"
            clickBurst={true}
            intro={true}
            style={{
              fontFamily:
                '"Inter", "SF Pro Text", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              letterSpacing: '0.42em',
              fontWeight: 700,
            }}
          >
            AIR CONDITIONERS
          </ScrambledText>
        </div>
      </div>
    </div>
  );
};

export default ScrambledPreloader;
