import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

export const ContactHighlightSection: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-highlight-heading"
      className="w-full bg-[#111827] py-16 sm:py-20 md:py-24 text-white relative overflow-hidden scroll-mt-[82px]"
    >
      {/* Subtle Atmospheric Red Radial Glow */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D71920]/10 rounded-full blur-3xl pointer-events-none -mr-40 -mt-40"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 text-center">
        {/* Main Heading */}
        <h2
          id="contact-highlight-heading"
          className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-tight max-w-3xl mx-auto font-sans"
        >
          Looking for the Right Air Conditioning Solution?
        </h2>

        {/* Red Accent Line */}
        <div className="w-12 h-1 bg-[#D71920] rounded-xs mx-auto mt-4 mb-5" aria-hidden="true" />

        {/* Supporting Description */}
        <p className="text-gray-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-8 sm:mb-10 font-sans">
          Get in touch with Covai Airconditioners to explore suitable cooling solutions for your
          space.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2.5 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-base px-8 py-3.5 rounded-md transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="tel:+919842223844"
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium text-base px-6 py-3.5 rounded-md border border-white/20 transition-all duration-200 backdrop-blur-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Phone className="w-4 h-4 text-[#D71920]" />
            <span>Call Our Team</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactHighlightSection;
