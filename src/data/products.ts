import type { ProductItem } from '@/types/product';

export const productsData: ProductItem[] = [
  {
    id: 'vrf-v-plus',
    name: 'Industrial Modular VRF System',
    category: 'VRV/VRF Systems',
    capacity: '6 HP - 96 HP Modular',
    description:
      'All-inverter variable refrigerant flow designed for hotels, corporate towers, and multi-tenant campuses.',
    specifications: {
      'COP Rating': 'Up to 4.85',
      Refrigerant: 'R410A / R32',
      'Operating Ambient': '-15°C to 52°C',
      Control: 'BACnet / Modbus BMS Integrated',
    },
  },
  {
    id: 'water-cooled-chiller',
    name: 'Centrifugal & Screw Water Chillers',
    category: 'Commercial',
    capacity: '100 TR - 1,200 TR',
    description:
      'Heavy-duty chillers engineered for continuous industrial manufacturing, textiles, and cleanrooms.',
    specifications: {
      Compressor: 'Semi-hermetic twin screw',
      Efficiency: '0.58 kW/TR',
      Evaporator: 'Direct expansion shell and tube',
    },
  },
  {
    id: 'ducted-split-inverter',
    name: 'Commercial Inverter Ducted Split AC',
    category: 'Commercial',
    capacity: '3.0 TR - 16.5 TR',
    description:
      'Concealed ceiling units providing high external static pressure for extensive duct runs in retail and showrooms.',
    specifications: {
      'Static Pressure': 'Up to 250 Pa',
      Fan: 'High-efficiency BLDC motor',
      Filtration: 'MERV 13 compatible',
    },
  },
  {
    id: 'precision-crac',
    name: 'Precision Computer Room Air Conditioners (CRAC)',
    category: 'Industrial',
    capacity: '5 kW - 120 kW',
    description:
      'Close control environmental cooling engineered for data centers, server rooms, and telecommunication switches.',
    specifications: {
      'Sensible Heat Ratio': '0.95 - 0.99',
      'Airflow Configuration': 'Upflow / Downflow',
      Monitoring: 'SNMP / Web-ready card',
    },
  },
];
