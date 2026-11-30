import React from 'react';
import { SlidersHorizontal, Building, Settings, ShieldCheck } from 'lucide-react';

interface ValueHighlight {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const VALUE_HIGHLIGHTS: ValueHighlight[] = [
  {
    icon: SlidersHorizontal,
    title: 'Suitable Cooling Solutions',
    description:
      'We carefully evaluate your room dimensions, layout, and usage patterns to recommend the ideal cooling capacity.',
  },
  {
    icon: Building,
    title: 'Residential & Commercial Applications',
    description:
      'Proven capability across individual residences, apartments, offices, retail spaces, and commercial facilities.',
  },
  {
    icon: Settings,
    title: 'Installation Support',
    description:
      'Professional indoor and outdoor unit positioning, precision piping, and clean electrical setup for optimal operation.',
  },
  {
    icon: ShieldCheck,
    title: 'Service & Maintenance',
    description:
      'Dependable post-installation support including seasonal maintenance, filter care, and fast troubleshooting.',
  },
];

export const WhyChooseCovaiSection: React.FC = () => {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="w-full bg-[#FFFFFF] py-16 sm:py-20 md:py-24 border-t border-gray-100"
    >
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2
            id="why-choose-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-tight font-sans"
          >
            Why Choose Covai Airconditioners?
          </h2>
          <div className="w-12 h-1 bg-[#D71920] rounded-xs mx-auto mt-3 mb-4" aria-hidden="true" />
          <p className="text-[#4B5563] text-base sm:text-lg leading-relaxed font-sans">
            Committed to providing dependable cooling systems, precision installation, and lasting
            customer support.
          </p>
        </div>

        {/* 4 Value Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {VALUE_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#F8FAFC] border border-gray-200/80 rounded-xl p-6 sm:p-7 flex flex-col items-start text-left shadow-xs transition-all duration-200 hover:shadow-md hover:border-gray-300"
              >
                <div className="w-12 h-12 rounded-lg bg-[#D71920]/10 text-[#D71920] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 stroke-[1.8]" aria-hidden="true" />
                </div>
                <h3 className="text-base sm:text-[17px] font-bold text-[#111827] mb-2 font-sans">
                  {item.title}
                </h3>
                <p className="text-[#667085] text-xs sm:text-[13.5px] leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseCovaiSection;
