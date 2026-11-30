import type { ServiceItem } from '@/types/service';

export const servicesData: ServiceItem[] = [
  {
    id: 'hvac-consultancy-design',
    title: 'HVAC Design & Engineering',
    shortDescription:
      'Custom architectural heat load analysis, duct design, and mechanical blueprints.',
    fullDescription:
      'Our chartered mechanical engineers carry out precision psychrometric analysis and ductwork layout design compliant with ISHRAE and ASHRAE standards.',
    iconName: 'DraftingCompass',
    features: [
      'Heat Load Calculations (HAP)',
      'BIM & CAD Ductwork Schematics',
      'Acoustic & Vibration Isolation',
    ],
  },
  {
    id: 'commercial-installation',
    title: 'Turnkey Installation',
    shortDescription:
      'Professional commissioning and structural mounting of major chiller and VRV systems.',
    fullDescription:
      'End-to-end installation covering piping, electrical switchgear integration, refrigerant charging, and certified dynamic testing.',
    iconName: 'Wrench',
    features: [
      'Certified Pipe Braziers',
      'Pressure Testing & Vacuum Dehydration',
      'Multi-tier Commissioning',
    ],
  },
  {
    id: 'preventative-amc',
    title: 'Preventative Maintenance & AMC',
    shortDescription:
      'Comprehensive annual maintenance contracts ensuring peak seasonal efficiency and reliability.',
    fullDescription:
      'Scheduled preventive inspections, chemical coil cleaning, lubrication, electrical health checks, and priority emergency dispatch.',
    iconName: 'ShieldCheck',
    features: [
      'Guaranteed 4-hour SLA Response',
      'Scheduled Chemical Coil Descaling',
      'Compressor Health Telemetry',
    ],
  },
  {
    id: 'retrofitting-audits',
    title: 'Energy Audits & Retrofitting',
    shortDescription:
      'Modernization of legacy AC units to high-efficiency inverter and eco-refrigerant platforms.',
    fullDescription:
      'In-depth energy benchmarking, identifying parasitic heat losses, airflow balancing, and phased system upgrades with rapid ROI.',
    iconName: 'Zap',
    features: [
      'Thermal Imaging & Leak Detection',
      'VFD Integration for Pumps & Blowers',
      'R32 & R410A Eco Transition',
    ],
  },
];
