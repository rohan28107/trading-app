"use client";

import { useState } from "react";

import { AppHeader } from "@/components/common/AppHeader";

import { MarketSummary } from "./MarketSummary";

import { StockTable } from "./StockTable";

import { OrderTicket } from "@/components/orders/OrderTicket";

import type { StockSymbol } from "@/types/stock.types";
import MobileBottomNav from "../common/MobileBottomNav";

export function MarketDashboard() {
  const [selectedStock, setSelectedStock] = useState<StockSymbol>("RELIANCE");

  const [mobileOrderOpen, setMobileOrderOpen] = useState(false);

  const handleSelectStock = (symbol: StockSymbol) => {
    setSelectedStock(symbol);
    setMobileOrderOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader />

      <main className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Page heading */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Market Overview</h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor stocks and manage your trades.
          </p>
        </div>

        {/* Market summary */}
        <MarketSummary />

        {/* Main content */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Stock table */}
          <StockTable onSelectStock={handleSelectStock} />

          {/* Desktop order ticket */}
          <div className="hidden lg:block lg:sticky lg:top-20">
            <OrderTicket symbol={selectedStock} />
          </div>
        </div>
      </main>
      <MobileBottomNav />

      {/* Mobile order ticket */}
      {mobileOrderOpen && (
        <div className="lg:hidden">
          <button
            aria-label="Close order ticket"
            onClick={() => setMobileOrderOpen(false)}
            className="fixed inset-0 z-40 bg-black/40"
          />

          <OrderTicket
            symbol={selectedStock}
            mobileOpen
            onClose={() => setMobileOrderOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
