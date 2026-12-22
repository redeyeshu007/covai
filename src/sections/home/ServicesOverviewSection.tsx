import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface ServiceCardItem {
  id: string;
  title: string;
  serviceOption: string;
  image: string;
  alt: string;
  objectPosition: string;
}

const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: 'residential-ac',
    title: 'RESIDENTIAL AIR CONDITIONING',
    serviceOption: 'Residential Air Conditioning',
    image: '/assets/services/service-residential.webp',
    alt: 'Wall-mounted residential split air conditioning unit in a modern living room',
    objectPosition: 'object-top',
  },
  {
    id: 'commercial-ac',
    title: 'COMMERCIAL AIR CONDITIONING',
    serviceOption: 'Commercial Air Conditioning',
    image: '/assets/services/service-commercial.webp',
    alt: 'Commercial ceiling cassette HVAC equipment in a modern office workspace',
    objectPosition: 'object-top',
  },
  {
    id: 'ac-installation',
    title: 'AC INSTALLATION',
    serviceOption: 'AC Installation',
    image: '/assets/services/service-installation.webp',
    alt: 'Cleanly mounted indoor split AC system with insulated refrigerant piping',
    objectPosition: 'object-top',
  },
  {
    id: 'ac-repair-service',
    title: 'AC REPAIR & SERVICE',
    serviceOption: 'AC Repair & Service',
    image: '/assets/services/service-repair.webp',
    alt: 'Air conditioning unit with open service cover and HVAC diagnostic manifold gauges',
    objectPosition: 'object-center',
  },
  {
    id: 'ac-maintenance',
    title: 'AC MAINTENANCE',
    serviceOption: 'AC Maintenance',
    image: '/assets/services/service-maintenance.webp',
    alt: 'Preventive AC maintenance showcasing outdoor unit, cleaned air filters, and service tools',
    objectPosition: 'object-center',
  },
];

export const ServicesOverviewSection: React.FC = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-section-heading"
      className="w-full bg-[#FFFFFF] py-16 sm:py-20 md:py-24 border-t border-gray-100 scroll-mt-[82px] select-none"
    >
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Top Content Layout: Two-Column Header Area */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-12 md:mb-14">
          {/* LEFT: Large Heading */}
          <div className="max-w-xl text-left">
            <h2
              id="services-section-heading"
              className="text-3xl sm:text-4xl md:text-[42px] lg:text-[45px] font-extrabold text-[#111827] tracking-tight leading-[1.12] font-sans"
            >
              Complete Cooling Solutions
            </h2>
          </div>

          {/* RIGHT: Description + Minimal Text Link with Red Arrow */}
          <div className="max-w-xl text-left lg:text-right flex flex-col items-start lg:items-end">
            <p className="text-[#667085] text-base sm:text-[17px] leading-relaxed font-sans text-left lg:text-right">
              From residential cooling to commercial air conditioning, installation and ongoing
              maintenance, Covai Airconditioners provides solutions for different cooling
              requirements.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-[15px] sm:text-base font-bold text-[#111827] hover:text-[#033767] transition-colors mt-3.5 group"
            >
              <span>Contact Us</span>
              <span className="w-6 h-6 rounded-full bg-[#033767]/10 text-[#033767] flex items-center justify-center transition-all duration-200 group-hover:translate-x-1 group-hover:bg-[#033767] group-hover:text-white">
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
              </span>
            </Link>
          </div>
        </div>

        {/* Five Vertical Service Cards in a Single Row on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 w-full">
          {SERVICE_CARDS.map(card => (
            <Link
              key={card.id}
              to={`/contact?service=${encodeURIComponent(card.serviceOption)}`}
              state={{ service: card.serviceOption }}
              className="relative w-full h-[360px] sm:h-[390px] md:h-[410px] lg:h-[430px] rounded-[14px] overflow-hidden group cursor-pointer border border-gray-100/90 shadow-xs hover:shadow-md transition-all duration-300 block"
              aria-label={`${card.title} - Contact Covai Airconditioners`}
            >
              {/* Full Bleed Image */}
              <img
                src={card.image}
                alt={card.alt}
                className={`w-full h-full object-cover ${card.objectPosition} transition-transform duration-700 ease-out group-hover:scale-108`}
                loading="lazy"
              />

              {/* Subtle Dark Gradient Overlay (Stronger near bottom) */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/5 pointer-events-none transition-opacity duration-300 group-hover:from-black/95"
                aria-hidden="true"
              />

              {/* Bottom Content Area: Title on Left + Circular Red Arrow on Right */}
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-4.5 lg:p-4 xl:p-5 flex items-end justify-between gap-2.5 z-10 pointer-events-none">
                {/* Title */}
                <h3 className="text-white font-bold text-sm sm:text-[15px] lg:text-[14px] xl:text-[15px] leading-snug tracking-tight font-sans uppercase drop-shadow-sm line-clamp-2 text-left pr-1">
                  {card.title}
                </h3>

                {/* Circular Red Arrow Button */}
                <div
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-[#033767] text-white flex items-center justify-center shrink-0 shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0297DA]"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-4 h-4 stroke-[2.4] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverviewSection;
