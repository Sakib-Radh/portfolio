export interface NavItem {
  name: string;
  href: string;
  badge?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { name: "Overview", href: "#hero" },
  { name: "Journey", href: "#journey" },
  { name: "Impact & Telemetry", href: "#impact", badge: "Case Studies" },
  { name: "Architecture", href: "#architecture" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Terminal", href: "#terminal", badge: "CLI" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

