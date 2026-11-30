import React from 'react';
import mitsubishiLogo from '@/assets/mitsubishi-electric.png';
import { ArrowUpRight } from 'lucide-react';

interface ProductCard {
  brandName: string;
  category: string;
  image: string;
  description: string;
  features: string[];
}

const BRAND_PRODUCTS: ProductCard[] = [
  {
    brandName: 'Mitsubishi Electric',
    category: 'Inverter Split Systems',
    image: '/images/expertise-residential.webp',
    description:
      'Advanced energy-efficient wall-mounted split air conditioners engineered for ultra-quiet operation and precise temperature regulation.',
    features: [
      'High EER Inverter Technology',
      'Whisper-Quiet Operation',
      'Advanced Air Filtration',
    ],
  },
  {
    brandName: 'Mitsubishi Electric',
    category: 'Multi-Split Systems',
    image: '/images/covai-air-conditioning-banner.webp',
    description:
      'Versatile multi-room climate systems connecting multiple indoor units to a single outdoor unit for independent room temperature control.',
    features: [
      'Independent Zone Control',
      'Compact Outdoor Footprint',
      'Architectural Flexibility',
    ],
  },
  {
    brandName: 'Mitsubishi Electric',
    category: 'Commercial Cassette Units',
    image: '/images/expertise-commercial.webp',
    description:
      'Four-way ceiling cassette and ducted cooling units designed for uniform airflow distribution across offices, retail spaces, and clinics.',
    features: ['360° Uniform Airflow', 'Flush Ceiling Integration', 'High-Capacity Durability'],
  },
];

export const BrandPartnersSection: React.FC = () => {
  return (
    <section
      aria-labelledby="brand-partners-heading"
      className="w-full bg-[#FFFFFF] py-16 sm:py-20 md:py-24 border-t border-gray-100"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2
            id="brand-partners-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-tight font-sans"
          >
            Brands We Work With
          </h2>
          <div className="w-12 h-1 bg-[#D71920] rounded-xs mx-auto mt-3 mb-4" aria-hidden="true" />
          <p className="text-[#4B5563] text-base sm:text-lg leading-relaxed font-sans">
            Explore the air conditioning brands and products available through Covai
            Airconditioners.
          </p>
        </div>

        {/* 3-Column Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8 lg:gap-9">
          {BRAND_PRODUCTS.map((product, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] border border-gray-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col group"
            >
              {/* Product Image with Subtle Zoom */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.category}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

                {/* Brand Badge on Card */}
                <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-md shadow-xs flex items-center gap-2">
                  <img
                    src={mitsubishiLogo}
                    alt={product.brandName}
                    className="h-4 w-auto object-contain"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-[#D71920] uppercase tracking-wider font-sans">
                      {product.brandName}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#D71920] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#111827] mb-3 font-sans group-hover:text-[#D71920] transition-colors duration-200">
                    {product.category}
                  </h3>

                  <p className="text-sm text-[#4B5563] leading-relaxed mb-5 font-sans">
                    {product.description}
                  </p>
                </div>

                {/* Feature Tags */}
                <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-1.5">
                  {product.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="inline-block text-[11.5px] font-medium bg-[#F1F4F7] text-[#374151] px-2.5 py-1 rounded-sm"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandPartnersSection;
