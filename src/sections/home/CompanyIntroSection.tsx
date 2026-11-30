import React from 'react';
import { House, Building, Wrench, Settings } from 'lucide-react';

interface FeatureCardItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  bgClass: string;
  borderClass: string;
}

const FEATURE_CARDS: FeatureCardItem[] = [
  {
    icon: House,
    title: 'Residential Cooling Systems',
    description: 'Comfortable cooling solutions for homes.',
    bgClass: 'bg-[#F0F7FF]', // Soft Sky Blue tint
    borderClass: 'border-[#D9EAFA] hover:border-[#BFDBFE]',
  },
  {
    icon: Building,
    title: 'Commercial HVAC Solutions',
    description: 'Reliable cooling solutions for commercial spaces.',
    bgClass: 'bg-[#F4F6F9]', // Soft Slate Grey tint
    borderClass: 'border-[#DFE4EA] hover:border-[#CBD5E1]',
  },
  {
    icon: Wrench,
    title: 'Professional Installation Care',
    description: 'Professional air conditioning installation.',
    bgClass: 'bg-[#FFF5F5]', // Soft Coral Red tint
    borderClass: 'border-[#FED7D7] hover:border-[#FECACA]',
  },
  {
    icon: Settings,
    title: 'Dependable Maintenance Support',
    description: 'Reliable maintenance and service support.',
    bgClass: 'bg-[#F0FDF4]', // Soft Mint Sage tint
    borderClass: 'border-[#D1F2DD] hover:border-[#BBF7D0]',
  },
];

export const CompanyIntroSection: React.FC = () => {
  return (
    <section
      aria-labelledby="about-covai-heading"
      className="w-full bg-[#FFFFFF] pt-10 sm:pt-12 md:pt-14 pb-14 sm:pb-16 md:pb-20 border-t border-gray-100"
    >
      <div className="w-full max-w-[1150px] mx-auto px-4 sm:px-6 md:px-8 text-center flex flex-col items-center">
        {/* Main Heading (Single line on desktop) */}
        <h2
          id="about-covai-heading"
          className="text-2xl sm:text-3xl md:text-[34px] lg:text-[40px] xl:text-[42px] font-extrabold text-[#111827] tracking-tight leading-[1.16] font-sans text-center md:whitespace-nowrap max-w-none"
        >
          Cooling Solutions Built Around Your Needs
        </h2>

        {/* Short Red Accent Line Below Heading (approx 65px x 5px) */}
        <div
          className="w-[65px] h-[5px] bg-[#D71920] rounded-[2px] mx-auto mt-3 mb-4.5"
          aria-hidden="true"
        />

        {/* Centered Description Paragraph (max-w-[850px], font 18-19px, line-height 1.7-1.8, #4B5563) */}
        <p className="text-[#4B5563] text-[16px] sm:text-[17.5px] md:text-[18.5px] leading-[1.75] font-normal font-sans text-center max-w-[850px] mx-auto mb-7 sm:mb-8 md:mb-9">
          Covai Airconditioners provides air conditioning solutions for residential and commercial
          spaces, including product selection, installation, servicing and maintenance.
        </p>

        {/* Premium 2-Column x 2-Row Feature Cards Layout with Distinct Light Colors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 w-full">
          {FEATURE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className={`${card.bgClass} ${card.borderClass} border rounded-xl p-5 sm:p-6 md:p-6 flex items-start gap-4 sm:gap-4.5 text-left h-full transition-all duration-200 hover:shadow-xs group`}
              >
                {/* Red Outline Icon Container */}
                <div className="w-12 h-12 rounded-lg bg-white border border-gray-200/80 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform duration-200">
                  <Icon className="w-6 h-6 text-[#D71920] stroke-[1.8]" aria-hidden="true" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-[19px] font-bold text-[#111827] tracking-tight mb-1.5 font-sans">
                    {card.title}
                  </h3>
                  <p className="text-[#667085] text-sm sm:text-[15px] leading-relaxed font-sans">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CompanyIntroSection;
