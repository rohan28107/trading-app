"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  { label: "Markets", href: "/" },
  { label: "Watchlist", href: "/watchlist" },
  { label: "Holdings", href: "/holdings" },
  { label: "Alerts", href: "/alerts" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="hidden lg:flex items-center gap-6">
      {navigationItems.map((item) => {
        const active = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={
              active
                ? "font-semibold text-blue-600"
                : "text-gray-600 hover:text-blue-600"
            }
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
