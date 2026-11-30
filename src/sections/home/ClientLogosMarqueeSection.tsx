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
      <div className="flex items-center justify-center gap-2.5 py-3 px-4 w-full">
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E293B] shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <polygon points="12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9" />
        </svg>
        <span className="text-xl sm:text-2xl md:text-[24px] font-black tracking-widest text-[#1E293B] font-sans">
          NOVA
        </span>
      </div>
    ),
  },
  {
    id: 'client-skyline',
    name: 'SKYLINE',
    renderLogo: () => (
      <div className="flex items-center justify-center gap-2.5 py-3 px-4 w-full">
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 text-[#334155] shrink-0"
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
        <span className="text-xl sm:text-2xl md:text-[24px] font-black tracking-[0.18em] text-[#334155] font-sans">
          SKYLINE
        </span>
      </div>
    ),
  },
  {
    id: 'client-arco',
    name: 'ARCO',
    renderLogo: () => (
      <div className="flex items-center justify-center gap-2.5 py-3 px-4 w-full">
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E293B] shrink-0"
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
        <span className="text-xl sm:text-2xl md:text-[24px] font-black tracking-[0.16em] text-[#1E293B] font-sans">
          ARCO
        </span>
      </div>
    ),
  },
  {
    id: 'client-vista',
    name: 'VISTA',
    renderLogo: () => (
      <div className="flex items-center justify-center gap-2.5 py-3 px-4 w-full">
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 text-[#334155] shrink-0"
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
        <span className="text-xl sm:text-2xl md:text-[24px] font-extrabold tracking-[0.24em] text-[#334155] font-sans">
          VISTA
        </span>
      </div>
    ),
  },
];

interface ClientLogosMarqueeSectionProps {
  /**
   * Optional custom client logos list to replace placeholders.
   */
  logos?: ClientLogoItem[];
}

export const ClientLogosMarqueeSection: React.FC<ClientLogosMarqueeSectionProps> = ({
  logos = DEFAULT_CLIENT_LOGOS,
}) => {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="w-full bg-[#FFFFFF] py-14 sm:py-16 md:py-20 border-y border-gray-100 select-none"
    >
      <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-10 sm:mb-12 md:mb-14">
          <h2
            id="clients-heading"
            className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#111827] tracking-tight leading-tight font-sans"
          >
            Our Successful Clients
          </h2>
          <div className="w-12 h-1 bg-[#D71920] rounded-xs mx-auto mt-3" aria-hidden="true" />
        </div>

        {/* Static 4-Logo Layout: 4 in 1 row on Desktop, 2x2 on Tablet & Mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center justify-items-center">
          {logos.slice(0, 4).map(logo => (
            <div
              key={logo.id}
              className="flex items-center justify-center w-full opacity-85 hover:opacity-100 transition-opacity"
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogosMarqueeSection;
