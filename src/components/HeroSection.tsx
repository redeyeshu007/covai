import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { House, Building2, Wrench, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { ExclusiveDealerStrip } from '@/sections/home/ExclusiveDealerStrip';

interface HeroSlide {
  id: string;
  heading: string;
  description: string;
  image: string;
  mobileImage?: string;
  alt: string;
  objectPosition: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'commercial-hvac',
    heading: 'Complete Air Conditioning Solutions',
    description: 'Reliable air conditioning solutions for residential and commercial spaces.',
    image: '/images/hero/slide-01-commercial.png',
    alt: 'Multiple Mitsubishi Heavy Industries outdoor VRF units installed on a commercial rooftop by Covai Airconditioners',
    objectPosition: 'object-[46%_28%] sm:object-center',
  },
  {
    id: 'professional-installation',
    heading: 'Professional Installation',
    description: 'Carefully planned installation and dependable air conditioning solutions.',
    image: '/images/hero/slide-02-installation.png',
    alt: 'Insulated refrigerant piping loop and exterior condenser unit installed by Covai Airconditioners',
    objectPosition: 'object-[34%_30%] sm:object-center',
  },
  {
    id: 'residential-cooling',
    heading: 'Cooling for Every Space',
    description: 'Comfortable cooling solutions designed around your space and requirements.',
    image: '/images/hero/slide-03-residential.png',
    alt: 'Wall-mounted indoor split air conditioner installation by Covai Airconditioners',
    objectPosition: 'object-[56%_46%] sm:object-[center_58%]',
  },
  {
    id: 'heavy-duty-inverter-installation',
    heading: 'Professional Installation',
    description: 'Carefully planned installation and dependable air conditioning solutions.',
    image: '/assets/hero/projects/heavy-duty-inverter-installation-desktop.webp',
    mobileImage: '/assets/hero/projects/heavy-duty-inverter-installation-mobile.webp',
    alt: 'Wall-mounted Mitsubishi Heavy Industries Heavy Duty Inverter outdoor unit and insulated refrigerant piping installed by Covai Airconditioners',
    objectPosition: 'object-[50%_26%] sm:object-center',
  },
  {
    id: 'commercial-exterior-project',
    heading: 'Complete Air Conditioning Solutions',
    description: 'Reliable air conditioning solutions for residential and commercial spaces.',
    image: '/assets/hero/projects/commercial-exterior-project-desktop.webp',
    mobileImage: '/assets/hero/projects/commercial-exterior-project-mobile.webp',
    alt: 'Commercial facility exterior installation featuring a Mitsubishi Heavy Industries outdoor condensing unit by Covai Airconditioners',
    objectPosition: 'object-[50%_42%] sm:object-[center_82%]',
  },
  {
    id: 'bracket-mounted-inverter',
    heading: 'Cooling for Every Space',
    description: 'Comfortable cooling solutions designed around your space and requirements.',
    image: '/assets/hero/projects/bracket-mounted-inverter-desktop.webp',
    mobileImage: '/assets/hero/projects/bracket-mounted-inverter-mobile.webp',
    alt: 'Exterior wall-bracketed Mitsubishi Heavy Industries Inverter outdoor air conditioner unit installed by Covai Airconditioners',
    objectPosition: 'object-[50%_28%] sm:object-[center_48%]',
  },
];

const AUTOPLAY_INTERVAL_MS = 5500;

const LOOPING_SERVICES = [
  'RESIDENTIAL AIR CONDITIONING',
  'COMMERCIAL AIR CONDITIONING',
  'AC INSTALLATION',
  'AC REPAIR & SERVICE',
  'AC MAINTENANCE',
];

interface ServiceHighlight {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const SERVICE_HIGHLIGHTS: ServiceHighlight[] = [
  {
    icon: House,
    title: 'Residential Cooling',
    description: 'Air conditioning solutions for comfortable residential spaces.',
  },
  {
    icon: Building2,
    title: 'Commercial Cooling',
    description: 'Cooling solutions for offices and commercial environments.',
  },
  {
    icon: Wrench,
    title: 'Installation & Service',
    description: 'Professional installation, servicing and maintenance.',
  },
];

export const HeroSection: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [textRevealed, setTextRevealed] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 40);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const triggerTextEntrance = useCallback(() => {
    if (prefersReducedMotion) {
      setTextRevealed(true);
      return;
    }
    setTextRevealed(false);
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTextRevealed(true);
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [prefersReducedMotion]);

  const goToSlide = useCallback(
    (index: number) => {
      const normalized = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
      if (normalized === activeSlide) return;
      setActiveSlide(normalized);
      triggerTextEntrance();
    },
    [activeSlide, triggerTextEntrance]
  );

  const handleNext = useCallback(() => {
    goToSlide(activeSlide + 1);
  }, [activeSlide, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeSlide - 1);
  }, [activeSlide, goToSlide]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % HERO_SLIDES.length);
      triggerTextEntrance();
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isPaused, prefersReducedMotion, triggerTextEntrance]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    setIsPaused(false);
    if (!start) return;

    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('video-showcase');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div className="w-full flex flex-col bg-white">
      {/* =========================================================================
          SECTION ONE — CINEMATIC 3-SLIDE FULL-WIDTH HERO CAROUSEL
          ========================================================================= */}
      <section
        aria-roledescription="carousel"
        aria-label="Covai Airconditioners Project Highlights"
        tabIndex={0}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsPaused(false);
          }
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleKeyDown}
        className="relative w-full overflow-hidden bg-slate-900 h-[470px] sm:h-[520px] md:h-[560px] lg:h-[620px] flex items-end pb-6 pt-16 sm:py-0 sm:items-center select-none focus:outline-none"
      >
        {/* Crossfading Original Project Photographs */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-opacity ease-in-out ${
                prefersReducedMotion ? 'duration-0' : 'duration-1000'
              } ${isActive ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'}`}
            >
              {slide.mobileImage ? (
                <picture className="block w-full h-full">
                  <source media="(min-width: 640px)" srcSet={slide.image} type="image/webp" />
                  <img
                    src={slide.mobileImage}
                    alt={slide.alt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${slide.objectPosition}`}
                  />
                </picture>
              ) : (
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding={index === 0 ? 'sync' : 'async'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  className={`w-full h-full object-cover ${slide.objectPosition}`}
                />
              )}
            </div>
          );
        })}

        {/* Minimal Neutral Dark Scrim for Text Readability Without Color Cast or Blur */}
        <div
          className="hidden sm:block absolute inset-0 pointer-events-none z-10"
          style={{
            background: `linear-gradient(
              90deg,
              rgba(0, 0, 0, 0.42) 0%,
              rgba(0, 0, 0, 0.16) 45%,
              rgba(0, 0, 0, 0) 75%
            )`,
          }}
          aria-hidden="true"
        />
        <div
          className="sm:hidden absolute inset-0 pointer-events-none z-10"
          style={{
            background: `linear-gradient(
              0deg,
              rgba(0, 0, 0, 0.78) 0%,
              rgba(0, 0, 0, 0.42) 42%,
              rgba(0, 0, 0, 0.06) 72%,
              rgba(0, 0, 0, 0) 100%
            )`,
          }}
          aria-hidden="true"
        />

        {/* Subtle Left & Right Edge Arrow Navigation Buttons (No Pagination Dots) */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="flex absolute left-3 sm:left-4 lg:left-6 top-[31%] sm:top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-industrial-red text-white border border-white/30 items-center justify-center shadow-md transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className="flex absolute right-3 sm:right-4 lg:right-6 top-[31%] sm:top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-industrial-red text-white border border-white/30 items-center justify-center shadow-md transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
        </button>

        {/* Left-Aligned Hero Content (Bottom-Aligned on Mobile to Showcase Equipment Above) */}
        <div className="relative z-20 w-full max-w-[1380px] mx-auto px-5 sm:px-18 md:px-20 lg:px-24">
          <div
            key={currentSlide.id}
            aria-live="polite"
            className={`max-w-full sm:max-w-[460px] md:max-w-[520px] lg:max-w-[560px] transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
              mounted && textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <div className="flex items-stretch gap-3 sm:gap-3.5 md:gap-4">
              <span
                className="w-[4px] sm:w-[7px] md:w-[8px] bg-[#0297DA] rounded-[2px] shrink-0 self-stretch shadow-xs"
                aria-hidden="true"
              />
              <h1 className="text-[22px] xs:text-[24px] sm:text-[34px] md:text-[40px] lg:text-[46px] font-bold text-white tracking-tight leading-[1.15] drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] font-sans">
                {currentSlide.heading}
              </h1>
            </div>

            <p className="mt-2.5 sm:mt-4 text-[13.5px] sm:text-[16px] md:text-[17px] text-white/95 font-normal leading-snug sm:leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] font-sans max-w-[480px]">
              {currentSlide.description}
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="mt-4 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-4.5 sm:px-6 py-2.5 sm:py-3 rounded-[7px] bg-industrial-red hover:bg-industrial-red-hover text-white text-[13px] sm:text-[15px] font-bold tracking-wide shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 whitespace-nowrap"
              >
                Get a Quote
              </Link>

              <a
                href="#video-showcase"
                onClick={handleExploreClick}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-[7px] bg-black/50 hover:bg-black/65 text-white border border-white/60 text-[13px] sm:text-[15px] font-semibold tracking-wide shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION TWO — LOOPING SERVICES MARQUEE STRIP
          ========================================================================= */}
      <div
        aria-label="Services Ticker"
        className="w-full bg-[#000000] border-t border-b border-white/10 h-11 sm:h-12 md:h-[48px] flex items-center select-none overflow-hidden relative"
      >
        <div className="w-full marquee-gradient-mask overflow-hidden">
          <div className="animate-marquee-track flex items-center gap-8 sm:gap-10 md:gap-14">
            {/* Half 1 */}
            <div className="flex items-center gap-8 sm:gap-10 md:gap-14 shrink-0">
              {LOOPING_SERVICES.concat(LOOPING_SERVICES).map((service, idx) => (
                <div
                  key={`s1-${idx}`}
                  className="flex items-center gap-8 sm:gap-10 md:gap-14 shrink-0"
                >
                  <span className="text-xs sm:text-[13px] md:text-[13.5px] font-bold tracking-[0.18em] sm:tracking-[0.22em] text-white/95 uppercase font-sans whitespace-nowrap">
                    {service}
                  </span>
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#0297DA] shrink-0"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>

            {/* Half 2 (Exact duplicate for seamless infinite loop) */}
            <div
              className="flex items-center gap-8 sm:gap-10 md:gap-14 shrink-0"
              aria-hidden="true"
            >
              {LOOPING_SERVICES.concat(LOOPING_SERVICES).map((service, idx) => (
                <div
                  key={`s2-${idx}`}
                  className="flex items-center gap-8 sm:gap-10 md:gap-14 shrink-0"
                >
                  <span className="text-xs sm:text-[13px] md:text-[13.5px] font-bold tracking-[0.18em] sm:tracking-[0.22em] text-white/95 uppercase font-sans whitespace-nowrap">
                    {service}
                  </span>
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#0297DA] shrink-0"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          EXCLUSIVE DEALER RECOGNITION STRIP
          ========================================================================= */}
      <ExclusiveDealerStrip />

      {/* =========================================================================
          SECTION THREE — ENHANCED WHITE CONTENT AREA
          ========================================================================= */}
      <section
        aria-label="Air Conditioning Solutions Overview"
        className="w-full bg-[#FFFFFF] pt-7 sm:pt-8 md:pt-10 pb-12 sm:pb-14 md:pb-16"
      >
        <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6">
          {/* Main Heading (No "WHO WE ARE", direct start) */}
          <div className="text-center">
            <h2
              className={`text-[28px] sm:text-[32px] md:text-[38px] lg:text-[44px] font-extrabold text-[#111827] tracking-tight leading-tight text-center font-sans transition-all duration-700 ease-out ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
            >
              Air Conditioning Solutions
            </h2>

            {/* Small Horizontal Accent Underneath Heading */}
            <div
              className={`w-[50px] h-[4px] bg-[#033767] rounded-[2px] mx-auto mt-3 md:mt-3.5 transition-all duration-700 delay-100 ease-out ${
                mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}
              aria-hidden="true"
            />

            {/* Centered Supporting Description (Strict 2-line desktop presentation & deep dark black text) */}
            <p
              className={`mt-4 sm:mt-5 text-black text-[14px] sm:text-[14.5px] md:text-[15px] lg:text-[16px] leading-[1.75] max-w-[1240px] mx-auto text-center font-medium font-sans transition-all duration-700 delay-150 ease-out ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
            >
              <span className="lg:block">
                Covai Airconditioners provides air conditioning solutions for residential and
                commercial spaces. From selecting the right cooling system to
              </span>{' '}
              <span className="lg:block">
                professional installation, servicing and maintenance, we focus on delivering
                dependable solutions to meet different space and cooling requirements.
              </span>
            </p>
          </div>

          {/* Service Highlights — Three Columns */}
          <div
            className={`mt-9 md:mt-11 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-9 lg:gap-11 transition-all duration-700 delay-250 ease-out ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            {SERVICE_HIGHLIGHTS.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center text-center px-4 py-2 select-none group"
                >
                  {/* Simple Outline Icon */}
                  <div className="mb-3.5 sm:mb-4 flex items-center justify-center">
                    <IconComponent
                      className="w-[30px] h-[30px] md:w-[34px] md:h-[34px] text-[#033767] stroke-[1.8] transition-transform duration-200 group-hover:scale-105"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Dark Charcoal Heading */}
                  <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#111827] tracking-tight mb-2 font-sans">
                    {item.title}
                  </h3>

                  {/* Supporting Description */}
                  <p className="text-[14px] sm:text-[14.5px] text-[#374151] leading-relaxed max-w-[320px] font-sans">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
