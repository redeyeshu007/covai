import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from 'lucide-react';
import { siteConfig } from '@/constants/siteConfig';

const QUICK_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/#about' },
  { name: 'Services', href: '/#services' },
  { name: 'Contact', href: '/contact' },
];

const SERVICE_LINKS = [
  { name: 'Residential Air Conditioning', href: '/#services' },
  { name: 'Commercial Air Conditioning', href: '/#services' },
  { name: 'AC Installation', href: '/#services' },
  { name: 'AC Repair & Service', href: '/#services' },
  { name: 'AC Maintenance', href: '/#services' },
];

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      const targetId = href.replace('/#', '');
      if (location.pathname === '/') {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
          window.history.pushState(null, '', href);
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        e.preventDefault();
        navigate(href);
      }
    } else if (href === '/') {
      if (location.pathname === '/') {
        e.preventDefault();
        window.history.pushState(null, '', '/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        e.preventDefault();
        navigate('/');
      }
    } else {
      e.preventDefault();
      navigate(href);
    }
  };

  const cleanPhone = siteConfig.contact.phone.replace(/\s+/g, '');

  return (
    <footer
      aria-label="Site Footer"
      className="w-full bg-[#A80F18] text-white pt-16 sm:pt-20 pb-8 select-none border-t border-white/20"
    >
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Four-Column Layout on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-14 text-left">
          {/* COLUMN 1 – BRAND IDENTITY */}
          <div className="flex flex-col items-start space-y-4">
            <a
              href="/"
              onClick={e => handleNavClick(e, '/')}
              className="flex flex-col items-start text-left select-none group focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
              aria-label="Covai Air Conditioners Home"
            >
              <span className="text-2xl sm:text-[26px] font-black tracking-tight text-white leading-none font-sans">
                COVAI
              </span>
              <span className="text-[9.5px] sm:text-[10px] tracking-[0.24em] uppercase font-bold text-[#F5DCDD] mt-1 leading-none font-sans">
                AIR CONDITIONERS
              </span>
            </a>

            <p className="text-[#F5DCDD] text-sm leading-relaxed max-w-sm font-sans">
              Your trusted destination for residential and commercial air conditioning solutions,
              installation and maintenance.
            </p>

            {/* Social Media Icon Row */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#A80F18] border border-white/20 flex items-center justify-center transition-all duration-200"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#A80F18] border border-white/20 flex items-center justify-center transition-all duration-200"
                aria-label="Instagram"
              >
                <svg
                  className="w-4 h-4 fill-none stroke-current stroke-2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#A80F18] border border-white/20 flex items-center justify-center transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* COLUMN 2 – QUICK LINKS */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-base sm:text-[17px] font-bold text-white tracking-tight uppercase font-sans mb-1">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm sm:text-[15px] font-sans">
              {QUICK_LINKS.map(link => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={e => handleNavClick(e, link.href)}
                    className="text-[#F5DCDD] hover:text-white transition-colors duration-150 inline-block py-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3 – OUR SERVICES */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-base sm:text-[17px] font-bold text-white tracking-tight uppercase font-sans mb-1">
              Our Services
            </h3>
            <ul className="space-y-2 text-sm sm:text-[15px] font-sans">
              {SERVICE_LINKS.map(service => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    onClick={e => handleNavClick(e, service.href)}
                    className="text-[#F5DCDD] hover:text-white transition-colors duration-150 inline-block py-0.5"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4 – CONTACT INFORMATION */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-base sm:text-[17px] font-bold text-white tracking-tight uppercase font-sans mb-1">
              Contact Information
            </h3>

            <div className="space-y-3.5 text-sm sm:text-[14.5px] font-sans">
              {/* Phone */}
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-white shrink-0 mt-1" />
                <div>
                  <a
                    href={`tel:${cleanPhone}`}
                    className="text-[#F5DCDD] hover:text-white font-medium transition-colors block"
                  >
                    {siteConfig.contact.phone}
                  </a>
                  {siteConfig.contact.emergencyPhone !== siteConfig.contact.phone && (
                    <span className="text-xs text-white/70 block mt-0.5">
                      Emergency: {siteConfig.contact.emergencyPhone}
                    </span>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-white shrink-0 mt-1" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-[#F5DCDD] hover:text-white font-medium transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white shrink-0 mt-1" />
                <p className="text-[#F5DCDD] leading-relaxed">
                  {siteConfig.contact.address}
                </p>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-white shrink-0 mt-1" />
                <p className="text-[#F5DCDD] leading-relaxed">
                  {siteConfig.contact.workingHours}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM BAR */}
        <div className="pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#F5DCDD] font-sans">
          <p className="text-center sm:text-left">
            © 2026 Covai Airconditioners. All Rights Reserved.
          </p>
          <div className="flex items-center gap-3 text-center sm:text-right">
            <span className="text-[#F5DCDD]/90 hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-white/30" aria-hidden="true">|</span>
            <span className="text-[#F5DCDD]/90 hover:text-white transition-colors cursor-pointer">
              Terms & Conditions
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
