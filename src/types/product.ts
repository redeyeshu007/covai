export interface ProductItem {
  id: string;
  name: string;
  category: 'Commercial' | 'Industrial' | 'Residential' | 'VRV/VRF Systems';
  capacity: string;
  description: string;
  specifications: Record<string, string>;
}
