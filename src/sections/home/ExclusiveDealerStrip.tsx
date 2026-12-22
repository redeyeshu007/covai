import React from 'react';
import mitsubishiHeavyLogo from '@/assets/mitsubishi-heavy-industries.png';

export const ExclusiveDealerStrip: React.FC = () => {
  return (
    <section
      aria-label="Mitsubishi Heavy Industries Exclusive Dealer Recognition"
      className="w-full bg-[var(--color-industrial-red)] text-white border-t border-b border-white/15"
    >
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 py-5 sm:py-6 md:py-7 flex items-center gap-4 sm:gap-7 md:gap-9">
        {/* Left Horizontal Decorative Line */}
        <span className="flex-1 h-px bg-white/30 min-w-[16px]" aria-hidden="true" />

        {/* Centered Brand Recognition Lockup */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-6 md:gap-7 shrink-0">
          {/* Original Mitsubishi Heavy Industries Logo */}
          <div className="inline-flex items-center justify-center rounded-md bg-white px-3.5 py-1.5 sm:px-4 sm:py-2 shrink-0">
            <img
              src={mitsubishiHeavyLogo}
              alt="Mitsubishi Heavy Industries"
              className="h-6 sm:h-7 md:h-[30px] w-auto object-contain select-none"
            />
          </div>

          {/* Subtle Vertical Divider */}
          <span className="hidden sm:block h-8 w-px bg-white/30 shrink-0" aria-hidden="true" />

          {/* Short Recognition Text */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="text-[13px] sm:text-[14px] md:text-[15px] font-bold tracking-[0.18em] text-white uppercase leading-tight font-sans">
              EXCLUSIVE DEALER
            </span>
            <span className="mt-1 text-[10.5px] sm:text-[11px] md:text-[12px] font-medium tracking-[0.22em] text-white/80 uppercase leading-tight font-sans">
              COIMBATORE
            </span>
          </div>
        </div>

        {/* Right Horizontal Decorative Line */}
        <span className="flex-1 h-px bg-white/30 min-w-[16px]" aria-hidden="true" />
      </div>
    </section>
  );
};

export default ExclusiveDealerStrip;
