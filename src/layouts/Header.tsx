import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronRight, Phone } from 'lucide-react';
import { useScrollHeader } from '@/hooks/useScrollHeader';
import { siteConfig } from '@/constants/siteConfig';
import { cn } from '@/utils/cn';
import mitsubishiLogo from '@/assets/mitsubishi-electric.png';

interface NavItem {
  name: string;
  href: string;
}

const NAVBAR_LINKS: NavItem[] = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/#about' },
  { name: 'Services', href: '/#services' },
  { name: 'Clients', href: '/clients' },
  { name: 'Contact', href: '/contact' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isScrolled = useScrollHeader(15);
  const location = useLocation();
  const navigate = useNavigate();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const [activeSection, setActiveSection] = useState<string>('');

  const toggleMobileMenu = () => setMobileMenuOpen(prev => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Close mobile menu on route change
  useEffect(() => {
    closeMobileMenu();
  }, [location.pathname]);

  // Track active section on scroll
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const sectionIds = ['services', 'about'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      if (window.scrollY < 200) {
        setActiveSection('');
        return;
      }

      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const isItemActive = (href: string) => {
    if (location.pathname !== '/') {
      return location.pathname === href;
    }
    if (href === '/') {
      return activeSection === '';
    }
    if (href.startsWith('/#')) {
      return activeSection === href.replace('/#', '');
    }
    return false;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    closeMobileMenu();

    if (href.startsWith('tel:')) {
      return;
    }

    if (href.startsWith('/#')) {
      const targetId = href.replace('/#', '');
      if (location.pathname === '/') {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
          window.history.pushState(null, '', href);
          element.scrollIntoView({ behavior: 'smooth' });
          setActiveSection(targetId);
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
        setActiveSection('');
      } else {
        e.preventDefault();
        navigate('/');
      }
    } else {
      e.preventDefault();
      navigate(href);
    }
  };

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        closeMobileMenu();
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full h-[82px] bg-white transition-all duration-200 ease-in-out border-b',
        isScrolled
          ? 'shadow-[0_4px_20px_rgba(0,0,0,0.06)] border-gray-200/80'
          : 'border-gray-100 shadow-xs'
      )}
    >
      <div className="w-full h-full px-3.5 sm:px-6 md:px-8 lg:px-12 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Side: Brand Logo + Authorized Dealer Lockup */}
        <div className="flex items-center gap-2 sm:gap-3.5 md:gap-5 min-w-0">
          <Link
            to="/"
            onClick={e => handleNavClick(e, '/')}
            className="flex flex-col items-start text-left select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-industrial-red rounded-sm py-1 transition-opacity hover:opacity-90 shrink-0 cursor-pointer"
            aria-label="Covai Air Conditioners Home"
          >
            <span className="text-[19px] xs:text-2xl sm:text-[26px] font-black tracking-tight text-primary-text leading-none font-sans text-left">
              COVAI
            </span>
            <span className="text-[8px] xs:text-[8.5px] sm:text-[9.5px] md:text-[10px] tracking-[0.2em] sm:tracking-[0.24em] uppercase font-bold text-industrial-red mt-1 leading-none font-sans text-left">
              AIR CONDITIONERS
            </span>
          </Link>

          {/* Vertical Divider / Slash */}
          <div className="h-6 sm:h-8 md:h-9 w-[1.5px] bg-gray-300 shrink-0" aria-hidden="true" />

          {/* Authorized Mitsubishi Electric Dealer Lockup */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 select-none min-w-0">
            {/* Official Mitsubishi Electric Logo (transparent background) */}
            <img
              src={mitsubishiLogo}
              alt="Mitsubishi Electric Logo"
              className="h-5 xs:h-6 sm:h-7 md:h-8 w-auto object-contain shrink-0"
              loading="eager"
            />

            {/* Dealer Typography */}
            <div className="flex flex-col text-left min-w-0">
              <span className="text-[8px] sm:text-[10px] md:text-[11.5px] font-bold tracking-tight text-gray-700 leading-tight uppercase font-sans truncate">
                COIMBATORE NUMBER 1
              </span>
              <span className="text-[9.5px] sm:text-[11.5px] md:text-[13px] font-black tracking-tight text-primary-text leading-tight uppercase font-sans truncate">
                {/* Full name on sm+, compact on tiny screens */}
                <span className="inline sm:hidden">MITSUBISHI DEALERS</span>
                <span className="hidden sm:inline">MITSUBISHI ELECTRIC DEALERS</span>
              </span>
            </div>
          </div>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-8 lg:gap-10 shrink-0"
          aria-label="Main Navigation"
        >
          {NAVBAR_LINKS.map(item => {
            const isActive = isItemActive(item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={e => handleNavClick(e, item.href)}
                className={cn(
                  'relative py-2 text-[17px] lg:text-[18px] font-semibold transition-colors duration-200 tracking-normal group focus:outline-none focus-visible:ring-2 focus-visible:ring-industrial-red rounded-sm cursor-pointer',
                  isActive
                    ? 'text-industrial-red font-bold'
                    : 'text-gray-950 hover:text-industrial-red'
                )}
              >
                <span>{item.name}</span>
                {/* Subtle red indicator bar */}
                <span
                  className={cn(
                    'absolute -bottom-1 left-0 right-0 h-[3px] rounded-full transition-all duration-200',
                    isActive
                      ? 'bg-industrial-red opacity-100 scale-x-100'
                      : 'bg-industrial-red/70 opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                  )}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Side: Desktop CTA Button */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="/contact"
            onClick={e => handleNavClick(e, '/contact')}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-[7px] bg-industrial-red text-white text-[15px] font-bold tracking-wide shadow-xs hover:bg-industrial-red-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-industrial-red focus-visible:ring-offset-2 cursor-pointer"
          >
            GET A QUOTE
          </a>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <div className="flex md:hidden items-center shrink-0">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={toggleMobileMenu}
            className="p-2 -mr-1 text-gray-900 hover:text-industrial-red hover:bg-gray-100 active:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-industrial-red rounded-lg transition-all"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 xs:w-7 xs:h-7 stroke-[2.2]" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6 xs:w-7 xs:h-7 stroke-[2.2]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown & Drawer Panel */}
      <div
        id="mobile-navigation"
        ref={mobileMenuRef}
        className={cn(
          'fixed inset-x-0 top-[82px] bottom-0 z-50 md:hidden transition-all duration-250 ease-in-out flex flex-col bg-white border-t border-gray-100 shadow-2xl overflow-y-auto',
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0 visible'
            : 'opacity-0 pointer-events-none -translate-y-2 invisible'
        )}
      >
        <div className="px-5 py-5 flex flex-col justify-between min-h-full">
          {/* Top: Dealership Partnership Card on Mobile */}
          <div className="mb-5 p-4 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center gap-3">
            <img
              src={mitsubishiLogo}
              alt="Mitsubishi Electric Logo"
              className="h-9 w-auto object-contain shrink-0"
            />
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wide">
                Authorized Dealer
              </span>
              <span className="text-[13px] font-black text-gray-950 uppercase tracking-tight">
                Coimbatore No. 1 Mitsubishi Electric
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-1.5" aria-label="Mobile Navigation">
            {NAVBAR_LINKS.map(item => {
              const isActive = isItemActive(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={e => handleNavClick(e, item.href)}
                  className={cn(
                    'py-3.5 px-4 rounded-xl text-lg font-bold transition-all flex items-center justify-between cursor-pointer',
                    isActive
                      ? 'bg-industrial-red text-white shadow-xs'
                      : 'text-gray-950 hover:bg-gray-100 active:bg-gray-200'
                  )}
                >
                  <span className="tracking-tight">{item.name}</span>
                  <ChevronRight
                    className={cn(
                      'w-5 h-5 transition-transform',
                      isActive ? 'text-white' : 'text-gray-400'
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Bottom Actions: Call + Get a Quote */}
          <div className="pt-6 pb-4 space-y-3 mt-auto">
            {/* Quick Call Button */}
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm font-semibold hover:bg-gray-50 active:bg-gray-100 transition-colors"
            >
              <Phone className="w-4 h-4 text-industrial-red" />
              <span>Call {siteConfig.contact.phone}</span>
            </a>

            {/* Primary Action Button */}
            <a
              href="/contact"
              onClick={e => handleNavClick(e, '/contact')}
              className="w-full inline-flex items-center justify-center py-4 px-6 rounded-xl bg-industrial-red text-white text-base font-bold tracking-wide shadow-md hover:bg-industrial-red-hover active:scale-[0.99] transition-all cursor-pointer"
            >
              GET A QUOTE
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
