import React, { useState, useEffect } from 'react';
import { House, Building2, Wrench } from 'lucide-react';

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

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 40);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full flex flex-col bg-white">
      {/* =========================================================================
          SECTION ONE — COMPACT IMAGE BANNER
          ========================================================================= */}
      <section
        aria-label="Air Conditioning Solutions Banner"
        className="relative w-full overflow-hidden bg-slate-900 h-[210px] sm:h-[250px] md:h-[290px] lg:h-[320px] flex items-center select-none"
      >
        {/* Background AC Product Photograph */}
        <div
          className={`absolute inset-0 w-full h-full bg-cover bg-no-repeat bg-[center_right_15%] sm:bg-[center_right_20%] md:bg-[center_right] transition-opacity duration-700 ease-out ${
            mounted ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: "url('/images/covai-air-conditioning-banner.webp')",
          }}
          role="img"
          aria-label="Modern wall-mounted split air conditioner in a contemporary architectural setting"
        />

        {/* Subtle Dark Transparent Overlay for Heading Readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(
              90deg,
              rgba(0, 0, 0, 0.40) 0%,
              rgba(0, 0, 0, 0.18) 55%,
              rgba(0, 0, 0, 0.08) 100%
            )`,
          }}
        />

        {/* Banner Content Container (Only Headline & Vertical Red Accent) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex items-center">
          <div
            className={`flex items-stretch gap-2.5 sm:gap-3.5 md:gap-4 transition-all duration-700 ease-out ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            {/* Vertical Red Accent Bar */}
            <span
              className="w-[6px] sm:w-[8px] md:w-[9px] bg-[#0297DA] rounded-[2px] shrink-0 self-stretch shadow-xs"
              aria-hidden="true"
            />

            {/* Banner Headline */}
            <h1 className="text-[24px] xs:text-[27px] sm:text-[32px] md:text-[38px] lg:text-[44px] font-bold text-white tracking-tight leading-[1.14] drop-shadow-sm font-sans">
              Air Conditioning Solutions
            </h1>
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

            {/* Small Horizontal Red Accent Underneath Heading */}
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
                  {/* Simple Red Outline Icon */}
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
