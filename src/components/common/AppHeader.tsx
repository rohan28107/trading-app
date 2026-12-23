"use client";

import Link from "next/link";

import {
  ChartNoAxesCombined,
  Bell,
  Wallet,
  UserRound,
  ChevronDown,
} from "lucide-react";

import WalletBalance from "./WalletBalance";

import Navigation from "@/components/common/Navigation";
import { usePortfolioStore } from "@/stores/portfolio.store";
import { useState } from "react";
import { formatCurrency } from "@/lib/formatters";

export function AppHeader() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const balancePaise = usePortfolioStore((state) => state.balancePaise);
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-900 text-white">
            <ChartNoAxesCombined size={21} />
          </div>

          <span className="text-lg font-bold tracking-tight text-gray-900">
            TradeDesk
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-6">
          <Navigation />
        </div>

        {/* Right section */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <WalletBalance />
          </div>

          <button
            aria-label="Notifications"
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
          >
            <Bell size={20} />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsProfileOpen((prev) => !prev)}
              aria-label="Open profile menu"
              aria-expanded={isProfileOpen}
              className="flex items-center gap-1 rounded-full p-2 text-gray-700 hover:bg-gray-100"
            >
              <UserRound size={21} />
              <ChevronDown size={15} />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-50 p-2">
                    <Wallet size={20} className="text-blue-600" />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Available Balance</p>

                    <p className="text-lg font-bold text-gray-900">
                      {formatCurrency(balancePaise)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
