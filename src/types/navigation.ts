export interface NavItem {
  name: string;
  href: string;
  description?: string;
}

export interface FooterSection {
  title: string;
  links: NavItem[];
}
