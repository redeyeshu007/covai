export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: 'Commercial' | 'Hospitality' | 'Healthcare' | 'Industrial';
  location: string;
  tonnage: string;
  summary: string;
}
