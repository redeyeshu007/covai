import type { NavItem, FooterSection } from '@/types/navigation';

export const NAV_ITEMS: NavItem[] = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Products & Solutions', href: '/products' },
  { name: 'Services', href: '/services' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
];

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: 'Solutions',
    links: [
      { name: 'VRV / VRF Systems', href: '/products' },
      { name: 'Central Chiller Plants', href: '/products' },
      { name: 'Ductable Split ACs', href: '/products' },
      { name: 'Cleanroom HVAC Systems', href: '/products' },
    ],
  },
  {
    title: 'Services',
    links: [
      { name: 'HVAC Design & Engineering', href: '/services' },
      { name: 'Turnkey Installation', href: '/services' },
      { name: 'Annual Maintenance Contracts (AMC)', href: '/services' },
      { name: 'Energy Audits & Retrofitting', href: '/services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About Covai AC', href: '/about' },
      { name: 'Portfolio & Projects', href: '/projects' },
      { name: 'Quality Assurance', href: '/about' },
      { name: 'Contact Us', href: '/contact' },
    ],
  },
];
