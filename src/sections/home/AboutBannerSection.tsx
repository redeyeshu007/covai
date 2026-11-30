import React from 'react';

export const AboutBannerSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="About Covai Airconditioners Banner"
      className="relative w-full overflow-hidden bg-slate-950 h-[260px] sm:h-[300px] md:h-[340px] lg:h-[360px] flex items-center select-none scroll-mt-[82px]"
    >
      {/* Background HVAC Product Photograph */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-no-repeat bg-[center_right_15%] sm:bg-[center_right_25%] md:bg-[center_right]"
        style={{
          backgroundImage: "url('/covai-hero-main.webp')",
        }}
        role="img"
        aria-label="About Covai Airconditioners Banner"
      />

      {/* Dark Transparent Gradient Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(
            90deg,
            rgba(0, 0, 0, 0.65) 0%,
            rgba(0, 0, 0, 0.40) 55%,
            rgba(0, 0, 0, 0.20) 100%
          )`,
        }}
      />

      {/* Banner Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex items-center">
        <div className="flex items-stretch gap-3.5 sm:gap-4 md:gap-5 max-w-3xl">
          {/* Vertical Red Accent Bar */}
          <span
            className="w-[8px] sm:w-[9px] md:w-[10px] bg-[#D71920] rounded-[2px] shrink-0 self-stretch shadow-xs"
            aria-hidden="true"
          />

          {/* Heading & Supporting Line */}
          <div className="flex flex-col text-left">
            <h2 className="text-[26px] xs:text-[30px] sm:text-4xl md:text-[44px] lg:text-[48px] font-extrabold text-white tracking-tight leading-[1.12] drop-shadow-sm font-sans">
              About Covai Airconditioners
            </h2>
            <p className="mt-2 text-white/90 text-sm sm:text-base md:text-lg font-medium drop-shadow-xs font-sans">
              Your Trusted Partner for Complete Air Conditioning Solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBannerSection;
