import React from 'react';
import mitsubishiLogo from '@/assets/mitsubishi-electric.png';
import { ShieldCheck, Wind, Cpu } from 'lucide-react';

export const BrandAssociationSection: React.FC = () => {
  return (
    <section
      aria-labelledby="brand-association-heading"
      className="w-full bg-[#FFFFFF] py-16 sm:py-20 md:py-24 border-t border-gray-100"
    >
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2
            id="brand-association-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-tight font-sans"
          >
            Our Brand Association
          </h2>
          <div className="w-12 h-1 bg-[#D71920] rounded-xs mx-auto mt-3 mb-4" aria-hidden="true" />
          <p className="text-[#4B5563] text-base sm:text-lg leading-relaxed font-sans">
            Explore the air conditioning brand and products associated with Covai Airconditioners.
          </p>
        </div>

        {/* Brand Association Hero Card */}
        <div className="bg-[#F8FAFC] border border-gray-200/80 rounded-2xl p-8 sm:p-12 md:p-14 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Logo Presentation with Ample Whitespace */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 sm:p-8 bg-white border border-gray-100 rounded-xl shadow-xs">
              <img
                src={mitsubishiLogo}
                alt="Mitsubishi Electric"
                className="w-full max-w-[260px] sm:max-w-[300px] h-auto object-contain select-none"
                loading="lazy"
              />
              <span className="mt-4 text-xs font-semibold uppercase tracking-wider text-gray-500 font-sans">
                Associated Cooling Systems
              </span>
            </div>

            {/* Factual, Verified Association Text */}
            <div className="lg:col-span-7 flex flex-col text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-[#111827] mb-3 font-sans">
                Reliable Mitsubishi Electric Cooling Technology
              </h3>
              <p className="text-[#4B5563] text-base sm:text-[16.5px] leading-relaxed mb-6 font-sans">
                Covai Airconditioners works with genuine Mitsubishi Electric air conditioning
                equipment, providing professional selection guidance, installation, and ongoing
                maintenance. Known globally for quiet operation, energy efficiency, and long-term
                durability, these systems deliver balanced climate control for homes and commercial
                spaces.
              </p>

              {/* Verified Product Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-start gap-3">
                  <Wind className="w-5 h-5 text-[#D71920] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-sm font-bold text-[#111827]">Inverter Splits</h4>
                    <p className="text-xs text-gray-500 mt-0.5">High-efficiency room cooling</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Cpu className="w-5 h-5 text-[#D71920] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-sm font-bold text-[#111827]">Multi-Split Units</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Zoned architectural comfort</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="w-5 h-5 text-[#D71920] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-[#111827]">Commercial Systems</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Ductless & cassette units</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandAssociationSection;
