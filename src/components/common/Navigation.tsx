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
    <nav className="hidden items-center gap-6 md:flex">
      {navigationItems.map(({ label, href }) => {
        const isActive =
          pathname === href || (href !== "/" && pathname.startsWith(href));

        return (
          <Link
            key={href}
            href={href}
            className={`text-sm font-medium transition-colors ${
              isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-900"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
