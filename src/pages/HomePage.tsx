import React from 'react';
import { HeroSection } from '@/components/HeroSection';
import { AboutBannerSection } from '@/sections/home/AboutBannerSection';
import { CompanyIntroSection } from '@/sections/home/CompanyIntroSection';
import { ClientLogosMarqueeSection } from '@/sections/home/ClientLogosMarqueeSection';
import { VideoShowcaseSection } from '@/sections/home/VideoShowcaseSection';
import { ServicesOverviewSection } from '@/sections/home/ServicesOverviewSection';
import { GoogleReviewsSection } from '@/sections/home/GoogleReviewsSection';

export const HomePage: React.FC = () => {
  return (
    <>
      {/* Hero Banner, Breadcrumb & Air Conditioning Solutions Intro */}
      <HeroSection />

      {/* Section 1: About Covai Airconditioners — Compact Banner */}
      <AboutBannerSection />

      {/* Section 2: Cooling Solutions Built Around Your Needs — About Content */}
      <CompanyIntroSection />

      {/* Section 3: Successful Clients Logo Showcase — Infinite Marquee */}
      <ClientLogosMarqueeSection />

      {/* Section 4: Cinematic Video Showcase Gallery */}
      <VideoShowcaseSection />

      {/* Section 5: Google Reviews Section — Business Summary & Looping Reviews */}
      <GoogleReviewsSection />

      {/* Section 6: Premium Services Section — 5 Vertical Image Cards */}
      <ServicesOverviewSection />
    </>
  );
};

export default HomePage;
