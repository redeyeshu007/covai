import React from 'react';

export interface ClientLogoItem {
  id: string;
  name: string;
  logoSrc?: string;
  renderLogo?: () => React.ReactNode;
}

const DEFAULT_CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: 'client-nova',
    name: 'NOVA',
    renderLogo: () => (
      <div className="flex items-center gap-2 select-none group/logo py-2 transition-transform duration-200 hover:scale-105">
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E293B] group-hover/logo:text-[#D71920] transition-colors"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <polygon points="12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9" />
        </svg>
        <span className="text-xl sm:text-2xl md:text-[25px] font-black tracking-widest text-[#1E293B] group-hover/logo:text-[#111827] font-sans">
          NOVA
        </span>
      </div>
    ),
  },
  {
    id: 'client-skyline',
    name: 'SKYLINE',
    renderLogo: () => (
      <div className="flex items-center gap-2.5 select-none group/logo py-2 transition-transform duration-200 hover:scale-105">
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 text-[#334155] group-hover/logo:text-[#D71920] transition-colors"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 21h18" />
          <path d="M5 21V7l4-3v17" />
          <path d="M9 10l5-2v13" />
          <path d="M14 12l5-3v12" />
        </svg>
        <span className="text-xl sm:text-2xl md:text-[25px] font-black tracking-[0.18em] text-[#334155] group-hover/logo:text-[#111827] font-sans">
          SKYLINE
        </span>
      </div>
    ),
  },
  {
    id: 'client-arco',
    name: 'ARCO',
    renderLogo: () => (
      <div className="flex items-center gap-2.5 select-none group/logo py-2 transition-transform duration-200 hover:scale-105">
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E293B] group-hover/logo:text-[#D71920] transition-colors"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 19C4 10.716 10.716 4 19 4" />
          <path d="M9 19C9 13.477 13.477 9 19 9" />
        </svg>
        <span className="text-xl sm:text-2xl md:text-[25px] font-black tracking-[0.16em] text-[#1E293B] group-hover/logo:text-[#111827] font-sans">
          ARCO
        </span>
      </div>
    ),
  },
  {
    id: 'client-vista',
    name: 'VISTA',
    renderLogo: () => (
      <div className="flex items-center gap-2 select-none group/logo py-2 transition-transform duration-200 hover:scale-105">
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 text-[#334155] group-hover/logo:text-[#D71920] transition-colors"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="3 19 9 7 15 19 3 19" />
          <polygon points="12 19 16 11 20 19 12 19" />
        </svg>
        <span className="text-xl sm:text-2xl md:text-[25px] font-extrabold tracking-[0.24em] text-[#334155] group-hover/logo:text-[#111827] font-sans">
          VISTA
        </span>
      </div>
    ),
  },
  {
    id: 'client-zenith',
    name: 'ZENITH',
    renderLogo: () => (
      <div className="flex items-center gap-2.5 select-none group/logo py-2 transition-transform duration-200 hover:scale-105">
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E293B] group-hover/logo:text-[#D71920] transition-colors"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="12 2 22 8.5 12 15 2 8.5 12 2" />
          <polyline points="2 15.5 12 22 22 15.5" />
        </svg>
        <span className="text-xl sm:text-2xl md:text-[25px] font-black tracking-[0.2em] text-[#1E293B] group-hover/logo:text-[#111827] font-sans">
          ZENITH
        </span>
      </div>
    ),
  },
];

interface ClientLogosMarqueeSectionProps {
  /**
   * Custom client logos list to replace placeholders later.
   */
  logos?: ClientLogoItem[];
}

export const ClientLogosMarqueeSection: React.FC<ClientLogosMarqueeSectionProps> = ({
  logos = DEFAULT_CLIENT_LOGOS,
}) => {
  // Multiply the logo list to guarantee uninterrupted width coverage across any viewport
  const duplicatedLogos = [...logos, ...logos];

  const renderLogoItem = (logo: ClientLogoItem, key: string) => {
    return (
      <div
        key={key}
        className="flex items-center justify-center shrink-0 px-4 sm:px-6 opacity-75 hover:opacity-100 transition-opacity duration-200 cursor-default"
      >
        {logo.logoSrc ? (
          <img
            src={logo.logoSrc}
            alt={logo.name}
            className="h-7 sm:h-8 md:h-9 w-auto max-w-[150px] sm:max-w-[180px] object-contain select-none"
            loading="lazy"
          />
        ) : logo.renderLogo ? (
          logo.renderLogo()
        ) : (
          <span className="text-xl sm:text-2xl font-bold tracking-wider text-gray-800 font-sans">
            {logo.name}
          </span>
        )}
      </div>
    );
  };

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="w-full bg-[#FFFFFF] pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12 border-y border-gray-100 overflow-hidden relative select-none"
    >
      {/* Section Heading */}
      <div className="w-full max-w-[1150px] mx-auto px-4 sm:px-6 md:px-8 text-center mb-7 sm:mb-8 md:mb-10">
        <h2
          id="clients-heading"
          className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#111827] tracking-tight leading-tight font-sans"
        >
          Our Successful Clients
        </h2>
        <div className="w-12 h-1 bg-[#D71920] rounded-xs mx-auto mt-3" aria-hidden="true" />
      </div>

      <div className="w-full marquee-gradient-mask overflow-hidden">
        {/* Infinite Marquee Track: Half 1 + Half 2 */}
        <div className="animate-marquee-track flex items-center gap-8 sm:gap-12 md:gap-16 lg:gap-20">
          {/* Half 1 */}
          <div className="flex items-center gap-8 sm:gap-12 md:gap-16 lg:gap-20 shrink-0">
            {duplicatedLogos.map((logo, idx) => renderLogoItem(logo, `first-${logo.id}-${idx}`))}
          </div>

          {/* Half 2 (Exact duplicate for seamless looping) */}
          <div
            className="flex items-center gap-8 sm:gap-12 md:gap-16 lg:gap-20 shrink-0"
            aria-hidden="true"
          >
            {duplicatedLogos.map((logo, idx) => renderLogoItem(logo, `second-${logo.id}-${idx}`))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogosMarqueeSection;
