"use client";

import { useCallback, useState } from "react";

import { AppHeader } from "@/components/common/AppHeader";
import MobileBottomNav from "../common/MobileBottomNav";

import { MarketSummary } from "./MarketSummary";
import StockTable from "./StockTable";
import OrderTicket from "@/components/orders/OrderTicket";

import type { StockSymbol } from "@/types/stock.types";

export function MarketDashboard() {
  const [selectedStock, setSelectedStock] = useState<StockSymbol>("RELIANCE");

  const [mobileOrderOpen, setMobileOrderOpen] = useState(false);

  const handleSelectStock = useCallback((symbol: StockSymbol) => {
    // Always update the selected stock
    setSelectedStock(symbol);

    // Open drawer only on mobile and tablet
    const isMobileOrTablet = window.matchMedia("(max-width: 1023px)").matches;

    if (isMobileOrTablet) {
      setMobileOrderOpen(true);
    }
  }, []);

  const closeMobileOrder = () => {
    setMobileOrderOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader />

      <main className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-6">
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
          <div className="hidden lg:sticky lg:top-20 lg:block">
            <OrderTicket symbol={selectedStock} mobileOpen={false} />
          </div>
        </div>
      </main>

      <MobileBottomNav />

      {/* Mobile and tablet order drawer */}
      {mobileOrderOpen && (
        <div className="lg:hidden">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close order ticket"
            onClick={closeMobileOrder}
            className="fixed inset-0 z-40 bg-black/40"
          />

          {/* Order ticket */}
          <OrderTicket
            symbol={selectedStock}
            mobileOpen={true}
            onClose={closeMobileOrder}
          />
        </div>
      )}
    </div>
  );
}
