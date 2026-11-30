import React from 'react';
import { House, Building2, Wrench } from 'lucide-react';

interface ExpertiseItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    icon: House,
    title: 'Residential Cooling',
    description: 'Air conditioning solutions designed for comfortable residential environments.',
  },
  {
    icon: Building2,
    title: 'Commercial Cooling',
    description: 'Cooling solutions for offices, business spaces and commercial environments.',
  },
  {
    icon: Wrench,
    title: 'Installation & Service',
    description: 'Air conditioning installation, servicing and maintenance support.',
  },
];

export const ExpertiseSection: React.FC = () => {
  return (
    <section
      aria-labelledby="expertise-heading"
      className="w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24 border-t border-gray-200/70"
    >
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2
            id="expertise-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-tight font-sans"
          >
            Our Air Conditioning Expertise
          </h2>
          <div className="w-12 h-1 bg-[#D71920] rounded-xs mx-auto mt-3 mb-4" aria-hidden="true" />
          <p className="text-[#4B5563] text-base sm:text-lg leading-relaxed font-sans">
            Specialized cooling solutions tailored for precision comfort, energy efficiency, and
            reliable performance.
          </p>
        </div>

        {/* 3 Equal Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {EXPERTISE_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-gray-200/80 rounded-xl p-8 sm:p-9 flex flex-col items-center text-center shadow-xs transition-all duration-200 hover:shadow-md hover:border-gray-300 group"
              >
                {/* Red Outline Icon */}
                <div className="w-14 h-14 rounded-full bg-[#D71920]/8 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
                  <Icon className="w-7 h-7 text-[#D71920] stroke-[1.8]" aria-hidden="true" />
                </div>

                {/* Dark Charcoal Heading */}
                <h3 className="text-lg sm:text-xl font-bold text-[#111827] mb-2.5 font-sans">
                  {item.title}
                </h3>

                {/* Muted Grey Description */}
                <p className="text-[#667085] text-sm sm:text-[15px] leading-relaxed font-sans">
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

export default ExpertiseSection;
