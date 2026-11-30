import React from 'react';
import { House, Building2, Wrench, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ExpertiseCategory {
  title: string;
  description: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
}

const EXPERTISE_CATEGORIES: ExpertiseCategory[] = [
  {
    title: 'Residential',
    description: 'Air conditioning solutions for comfortable residential spaces.',
    image: '/images/expertise-residential.webp',
    icon: House,
  },
  {
    title: 'Commercial',
    description: 'Cooling solutions for offices and commercial environments.',
    image: '/images/expertise-commercial.webp',
    icon: Building2,
  },
  {
    title: 'Installation & Service',
    description: 'Installation, servicing and maintenance support for air conditioning systems.',
    image: '/images/expertise-installation.webp',
    icon: Wrench,
  },
];

export const ExpertiseCategoriesSection: React.FC = () => {
  return (
    <section
      id="services"
      aria-labelledby="our-expertise-heading"
      className="w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24 border-t border-gray-200/80 scroll-mt-[82px]"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2
            id="our-expertise-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-tight font-sans"
          >
            Our Expertise
          </h2>
          <div className="w-12 h-1 bg-[#D71920] rounded-xs mx-auto mt-3 mb-4" aria-hidden="true" />
          <p className="text-[#4B5563] text-base sm:text-lg leading-relaxed font-sans">
            Tailored climate systems and technical services crafted for homes, businesses, and
            commercial spaces.
          </p>
        </div>

        {/* Three Image-Led Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8 lg:gap-9">
          {EXPERTISE_CATEGORIES.map((category, idx) => {
            const Icon = category.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col group"
              >
                {/* Image Container with Subtle Hover Zoom */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-80" />

                  {/* Corner Red Icon Badge */}
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-white/95 backdrop-blur-xs text-[#D71920] flex items-center justify-center shadow-xs">
                    <Icon className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#111827] mb-2.5 font-sans group-hover:text-[#D71920] transition-colors duration-200">
                      {category.title}
                    </h3>
                    <p className="text-sm sm:text-[14.5px] text-[#4B5563] leading-relaxed font-sans mb-6">
                      {category.description}
                    </p>
                  </div>

                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#D71920] hover:text-[#B8141A] transition-colors group-hover:translate-x-1 duration-200"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseCategoriesSection;
