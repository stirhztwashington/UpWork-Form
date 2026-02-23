import Link from "next/link";

import { ThemeSwitch } from "@/components/theme-switch";

const navigationItems = [
  { href: "/", label: "Demo" },
  { href: "/clickfunnels", label: "ClickFunnels Export" },
  { href: "/styles", label: "Styles" },
  { href: "/privacy", label: "Privacy" },
  { href: "/imprint", label: "Imprint" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-brand">
          Multi-Step Lead Kit
        </Link>
        <nav aria-label="Main navigation" className="site-nav">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <ThemeSwitch />
      </div>
    </header>
  );
}
