"use client";

import { useMemo, useState } from "react";
import { usePortfolioStore } from "@/stores/portfolio.store";
import { useMarketStore } from "@/stores/market.store";
import { calculateHoldingMetrics } from "@/lib/holdings";
import HoldingRow from "./HoldingRow";
import type { StockSymbol } from "@/types/stock.types";

type SortField = "symbol" | "pnl" | "currentValue";

type SortDirection = "asc" | "desc";

interface HoldingsTableProps {
  onSelectStock: (symbol: StockSymbol) => void;
}

export function HoldingsTable({ onSelectStock }: HoldingsTableProps) {
  const holdings = usePortfolioStore((state) => state.holdings);

  const [sortField, setSortField] = useState<SortField>("pnl");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  // Subscribe only to prices of stocks currently held.
  // Unrelated stock ticks won't cause this component to re-render.
  const heldPriceSignature = useMarketStore((state) =>
    holdings
      .map((holding) => state.prices[holding.symbol].pricePaise)
      .join(","),
  );

  const sortedHoldings = useMemo(() => {
    const holdingsWithMetrics = holdings.map((holding) => {
      const quote = useMarketStore.getState().prices[holding.symbol];

      return {
        holding,
        metrics: calculateHoldingMetrics(holding, quote.pricePaise),
      };
    });

    return holdingsWithMetrics.sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case "symbol":
          comparison = a.holding.symbol.localeCompare(b.holding.symbol);
          break;

        case "pnl":
          comparison = a.metrics.pnlPaise - b.metrics.pnlPaise;
          break;

        case "currentValue":
          comparison =
            a.metrics.currentValuePaise - b.metrics.currentValuePaise;
          break;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [holdings, sortField, sortDirection, heldPriceSignature]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const sortIndicator = (field: SortField) => {
    if (sortField !== field) return "↕";

    return sortDirection === "asc" ? "↑" : "↓";
  };

  if (holdings.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
        <h3 className="text-lg font-semibold text-gray-900">No holdings yet</h3>

        <p className="mt-2 text-sm text-gray-500">
          Your purchased stocks will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="border-b border-gray-200 px-5 py-4">
        <h2 className="font-semibold text-gray-900">Your Holdings</h2>

        <p className="mt-1 text-sm text-gray-500">
          {holdings.length} stocks in your portfolio
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th className="px-5 py-4">
                <button onClick={() => handleSort("symbol")}>
                  Symbol {sortIndicator("symbol")}
                </button>
              </th>

              <th className="px-5 py-4">Qty</th>
              <th className="px-5 py-4">Avg Cost</th>
              <th className="px-5 py-4">LTP</th>

              <th className="px-5 py-4">
                <button onClick={() => handleSort("currentValue")}>
                  Current Value {sortIndicator("currentValue")}
                </button>
              </th>

              <th className="px-5 py-4">
                <button onClick={() => handleSort("pnl")}>
                  P&L (₹) {sortIndicator("pnl")}
                </button>
              </th>

              <th className="px-5 py-4">P&L (%)</th>
            </tr>
          </thead>

          <tbody>
            {sortedHoldings.map(({ holding }) => (
              <HoldingRow
                key={holding.symbol}
                holding={holding}
                onSelect={onSelectStock}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
