import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface SoftLightShadowPreloaderProps {
  onComplete?: () => void;
  minDuration?: number;
}

export const SoftLightShadowPreloader: React.FC<SoftLightShadowPreloaderProps> = ({
  onComplete,
  minDuration = 2.7,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ambientShadowRef = useRef<HTMLDivElement>(null);
  const brandWordmarkRef = useRef<HTMLHeadingElement>(null);
  const lightReflectRef = useRef<HTMLSpanElement>(null);
  const descriptorRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const timer = setTimeout(() => {
        if (containerRef.current) {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.35,
            ease: 'power2.out',
            onComplete: () => {
              if (onComplete) onComplete();
            },
          });
        } else if (onComplete) {
          onComplete();
        }
      }, 700);
      return () => clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // STEP 7: Website Reveal (Smooth fade out)
          if (containerRef.current) {
            gsap.to(containerRef.current, {
              opacity: 0,
              scale: 1.008,
              duration: 0.45,
              ease: 'power2.inOut',
              onComplete: () => {
                if (onComplete) onComplete();
              },
            });
          } else if (onComplete) {
            onComplete();
          }
        },
      });

      // Initial visual states
      gsap.set(ambientShadowRef.current, { opacity: 0, scale: 0.85 });
      gsap.set(brandWordmarkRef.current, {
        opacity: 0,
        scale: 0.985,
        filter: 'blur(3px)',
      });
      gsap.set(lightReflectRef.current, {
        backgroundPosition: '160% 0%',
        opacity: 0,
      });
      gsap.set(descriptorRef.current, {
        opacity: 0,
        y: 6,
      });

      tl
        // STEP 1: Pure White Opening (0 - 0.4s)
        // Clean white screen, intentional quiet pause
        .to({}, { duration: 0.4 })

        // STEP 2: Shadow Formation (0.4 - 1.0s)
        // Very soft ambient shadow emerges in the center
        .to(
          ambientShadowRef.current,
          {
            opacity: 1,
            scale: 1.0,
            duration: 0.6,
            ease: 'power1.inOut',
          },
          0.4
        )

        // STEP 3: COVAI Embossed Reveal (1.0 - 1.6s)
        // White embossed wordmark surfaces with realistic soft depth
        .to(
          brandWordmarkRef.current,
          {
            opacity: 1,
            scale: 1.0,
            filter: 'blur(0px)',
            duration: 0.6,
            ease: 'power2.out',
          },
          1.0
        )

        // STEP 4: Moving Light Reflection (1.6 - 2.0s)
        // Soft directional studio light glides across COVAI with subtle silver highlights
        .to(
          lightReflectRef.current,
          {
            opacity: 1,
            duration: 0.1,
            ease: 'power1.in',
          },
          1.58
        )
        .to(
          lightReflectRef.current,
          {
            backgroundPosition: '-60% 0%',
            duration: 0.45,
            ease: 'power1.inOut',
          },
          1.6
        )
        .to(
          lightReflectRef.current,
          {
            opacity: 0,
            duration: 0.15,
            ease: 'power1.out',
          },
          1.95
        )

        // STEP 5: Descriptor Reveal (2.0 - 2.3s)
        // AIR CONDITIONERS in charcoal grey reveals directly underneath
        .to(
          descriptorRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out',
          },
          2.0
        )

        // STEP 6: Final Logo Hold (2.3 - 2.7s)
        // Hold the pristine embossed brand lockup before website reveal
        .to({}, { duration: Math.max(0.1, minDuration - 2.3) });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [minDuration, onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-white overflow-hidden select-none pointer-events-auto"
      style={{
        backgroundColor: '#FFFFFF',
      }}
      aria-label="Covai Air Conditioners Loading"
      role="status"
    >
      {/* Brand Composition Container */}
      <div className="relative flex flex-col items-center justify-center px-4">
        {/* Soft Ambient Contact Shadow (Step 2: 0.4–1.0s) */}
        <div
          ref={ambientShadowRef}
          className="absolute -inset-x-12 -inset-y-8 rounded-full pointer-events-none opacity-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 46%, rgba(18, 24, 38, 0.055) 0%, rgba(18, 24, 38, 0.02) 48%, rgba(255, 255, 255, 0) 72%)',
            filter: 'blur(20px)',
            transform: 'translateZ(0)',
          }}
        />

        {/* Embossed COVAI Wordmark (Step 3 & 4) */}
        <div className="relative flex items-center justify-center">
          <h1
            ref={brandWordmarkRef}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-black uppercase text-center leading-none tracking-[0.14em] sm:tracking-[0.18em]"
            style={{
              fontFamily:
                '"Inter", "Montserrat", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              color: '#FFFFFF',
              /* Natural White-on-White Embossed Surface Relief */
              textShadow: `
                -1px -1px 1px rgba(255, 255, 255, 0.95),
                -2px -2px 3px rgba(255, 255, 255, 0.65),
                1px 1px 1px rgba(18, 24, 38, 0.09),
                2px 3px 5px rgba(18, 24, 38, 0.075),
                4px 7px 14px rgba(18, 24, 38, 0.05),
                8px 16px 30px rgba(18, 24, 38, 0.035)
              `,
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale',
              transform: 'translateZ(0)',
              willChange: 'transform, opacity, filter',
            }}
          >
            COVAI
          </h1>

          {/* Directional Soft Light Reflection Layer (Step 4: 1.6–2.0s) */}
          <span
            ref={lightReflectRef}
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-black uppercase text-center leading-none tracking-[0.14em] sm:tracking-[0.18em] opacity-0"
            style={{
              fontFamily:
                '"Inter", "Montserrat", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              background: `
                linear-gradient(
                  112deg,
                  transparent 22%,
                  rgba(255, 255, 255, 0) 36%,
                  rgba(215, 222, 232, 0.38) 46%,
                  rgba(255, 255, 255, 0.96) 50%,
                  rgba(215, 222, 232, 0.38) 54%,
                  rgba(255, 255, 255, 0) 64%,
                  transparent 78%
                )
              `,
              backgroundSize: '240% 100%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 1px rgba(255, 255, 255, 0.8))',
              transform: 'translateZ(0)',
              willChange: 'background-position, opacity',
            }}
          >
            COVAI
          </span>
        </div>

        {/* Clean Charcoal Brand Descriptor (Step 5: 2.0–2.3s) */}
        {/* Strictly: AIR CONDITIONERS directly below COVAI, no lines, no dividers */}
        <p
          ref={descriptorRef}
          className="mt-3 sm:mt-4 md:mt-5 text-center font-semibold uppercase text-[10px] sm:text-xs md:text-sm tracking-[0.34em] sm:tracking-[0.42em] select-none opacity-0"
          style={{
            fontFamily:
              '"Inter", "SF Pro Text", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            color: '#414141',
            letterSpacing: '0.38em',
            willChange: 'transform, opacity',
          }}
        >
          AIR CONDITIONERS
        </p>
      </div>
    </div>
  );
};

export default SoftLightShadowPreloader;
