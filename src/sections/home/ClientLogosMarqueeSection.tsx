import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { clientsData } from '@/data/clients';
import type { InfiniteMenuItem } from '@/components/InfiniteMenu';

const PRIORITY_CLIENT_TITLES = [
  'ROOTS INDUSTRIES IND PVT LTD',
  'COMMISSIONER OFFICE COIMBATORE',
  'GILBARCO VEEDER ROOT IND PVT LTD',
  'NIPPON EXPRESS IND PVT LTD',
  'ZONE CONNECT BY THE PARK',
  'PMJ JEWELS - COIMBATORE',
  'VISWA AND DEVJI DIAMONDS -CBE',
  'SHANKAR IAS ACADEMY -CBE',
];

const WIDE_LOGO_TITLES = new Set([
  'COMMISSIONER OFFICE COIMBATORE',
  'GILBARCO VEEDER ROOT IND PVT LTD',
  'NIPPON EXPRESS IND PVT LTD',
]);

function selectImportantClients(items: InfiniteMenuItem[]): InfiniteMenuItem[] {
  const uniqueMap = new Map<string, InfiniteMenuItem>();
  for (const item of items) {
    const key = (item.title || item.image).trim().toUpperCase();
    if (!uniqueMap.has(key)) {
      uniqueMap.set(key, item);
    }
  }

  const selected: InfiniteMenuItem[] = [];
  for (const title of PRIORITY_CLIENT_TITLES) {
    const match = uniqueMap.get(title);
    if (match) {
      selected.push(match);
      uniqueMap.delete(title);
    }
  }

  for (const fallbackItem of uniqueMap.values()) {
    if (selected.length >= 8) break;
    selected.push(fallbackItem);
  }

  return selected.slice(0, 8);
}

export const ClientLogosMarqueeSection: React.FC = () => {
  const featuredClients = useMemo(() => selectImportantClients(clientsData), []);

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="w-full bg-[#FFFFFF] py-14 sm:py-16 md:py-20 border-t border-gray-100 select-none"
    >
      <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-6 sm:mb-8">
          <h2
            id="clients-heading"
            className="text-2xl sm:text-3xl md:text-[36px] font-extrabold text-[#111827] tracking-tight leading-tight font-sans"
          >
            Our Successful Clients
          </h2>
          <div className="w-12 h-1 bg-[#D71920] rounded-xs mx-auto mt-3" aria-hidden="true" />
        </div>

        {/* 2 Rows x 4 Columns Static Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2 sm:gap-x-8 sm:gap-y-4 md:gap-x-10 md:gap-y-4 items-center justify-items-center">
          {featuredClients.map((client, idx) => {
            const isWideLogo = WIDE_LOGO_TITLES.has((client.title || '').trim().toUpperCase());
            return (
              <div
                key={client.title || client.image || idx}
                className="w-full max-w-[230px] h-32 sm:h-40 md:h-44 flex items-center justify-center overflow-hidden p-1"
              >
                <img
                  src={client.image}
                  alt={client.title || `Client ${idx + 1}`}
                  className={`w-full h-full object-contain select-none ${
                    isWideLogo ? 'scale-[1.28] sm:scale-[1.35]' : ''
                  }`}
                  loading="lazy"
                />
              </div>
            );
          })}
        </div>

        {/* Centered CTA Button */}
        <div className="mt-6 sm:mt-8 flex justify-center">
          <Link
            to="/clients"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-[8px] bg-[#D71920] hover:bg-[#B8141A] active:scale-[0.99] text-white text-sm sm:text-base font-bold tracking-wide transition-all duration-200 shadow-xs hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D71920] focus-visible:ring-offset-2"
          >
            View All Clients
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ClientLogosMarqueeSection;
