"use client";

import Link from "next/link";

import { ChartNoAxesCombined, Bell } from "lucide-react";

import WalletBalance from "./WalletBalance";

import Navigation from "@/components/common/Navigation";

export function AppHeader() {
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

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-700">
            RG
          </div>
        </div>
      </div>
    </header>
  );
}
