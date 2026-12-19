export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Solutions', href: '/solutions/' },
  { label: 'Products', href: '/products/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Career', href: '/career/' },
  { label: 'Contact', href: '/contact/' },
];

export const HEADER_CTA: NavItem = {
  label: "Let's Discuss Your Project",
  href: '/contact/',
};

export const LEGAL_NAV: NavItem[] = [
  { label: 'Privacy Policy', href: '/privacy/' },
  { label: 'Terms of Use', href: '/terms/' },
];
