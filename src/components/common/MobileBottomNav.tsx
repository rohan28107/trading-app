"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Bookmark, BriefcaseBusiness, Bell } from "lucide-react";

const navigationItems = [
  {
    label: "Markets",
    href: "/",
    icon: Activity,
  },
  {
    label: "Watchlist",
    href: "/watchlist",
    icon: Bookmark,
  },
  {
    label: "Holdings",
    href: "/holdings",
    icon: BriefcaseBusiness,
  },
  {
    label: "Alerts",
    href: "/alerts",
    icon: Bell,
  },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full border-t border-gray-200 bg-white md:hidden">
      <div className="grid grid-cols-4">
        {navigationItems.map(({ label, href, icon: Icon }) => {
          const isActive =
            pathname === href || (href !== "/" && pathname.startsWith(href));

          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center gap-1 py-3 text-xs transition-colors ${
                isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className={isActive ? "font-semibold" : "font-medium"}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
