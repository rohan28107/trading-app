"use client";

import { useState } from "react";
import { AppHeader } from "@/components/common/AppHeader";
import MobileBottomNav from "@/components/common/MobileBottomNav";
import OrderTicket from "@/components/orders/OrderTicket";
import { HoldingsSummary } from "./HoldingsSummary";
import { HoldingsTable } from "./HoldingsTable";
import type { StockSymbol } from "@/types/stock.types";

export function HoldingsPage() {
  const [selectedStock, setSelectedStock] = useState<StockSymbol>("RELIANCE");

  const [mobileOrderOpen, setMobileOrderOpen] = useState(false);

  const handleSelectStock = (symbol: StockSymbol) => {
    setSelectedStock(symbol);

    if (window.matchMedia("(max-width: 1023px)").matches) {
      setMobileOrderOpen(true);
    }
  };

  const closeMobileOrder = () => setMobileOrderOpen(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader />

      <main className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Holdings</h1>

          <p className="mt-1 text-sm text-gray-500">
            Track your investments and portfolio performance.
          </p>
        </div>

        <HoldingsSummary />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <HoldingsTable onSelectStock={handleSelectStock} />

          <div className="sticky top-20 hidden lg:block">
            <OrderTicket symbol={selectedStock} mobileOpen={false} />
          </div>
        </div>
      </main>

      <MobileBottomNav />

      {mobileOrderOpen && (
        <div className="lg:hidden">
          <button
            aria-label="Close order ticket"
            onClick={closeMobileOrder}
            className="fixed inset-0 z-40 bg-black/40"
          />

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
