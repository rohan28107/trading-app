"use client";

import { useMemo, useState } from "react";

import { Search } from "lucide-react";

import { STOCKS } from "@/constants/stocks";

import { StockRow } from "./StockRow";

import type { StockSymbol } from "@/types/stock.types";

interface StockTableProps {
  onSelectStock: (symbol: StockSymbol) => void;
}

export function StockTable({ onSelectStock }: StockTableProps) {
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<StockSymbol[]>([]);

  const filteredStocks = useMemo(() => {
    return STOCKS.filter((stock) => {
      const query = search.toLowerCase();

      return (
        stock.symbol.toLowerCase().includes(query) ||
        stock.name.toLowerCase().includes(query)
      );
    });
  }, [search]);

  const toggleFavorite = (symbol: StockSymbol) => {
    setFavorites((current) =>
      current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [...current, symbol],
    );
  };

  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <h2 className="font-semibold text-gray-900">Market Watch</h2>

          <p className="mt-1 text-xs text-gray-500">
            Track your favourite stocks
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stocks..."
            className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-gray-400"
          />
        </div>
      </div>

      {/* Table headings */}
      <div className="grid grid-cols-[1.5fr_1fr_1fr_auto] gap-3 border-y border-gray-100 bg-gray-50 px-4 py-3 text-xs font-medium text-gray-500 sm:grid-cols-[1.7fr_1fr_1fr_1fr_auto]">
        <span>Stock</span>
        <span>Price</span>
        <span className="hidden sm:block">Change</span>
        <span>Change %</span>
        <span>Action</span>
      </div>

      {/* Stock rows */}
      {filteredStocks.length > 0 ? (
        filteredStocks.map((stock) => (
          <StockRow
            key={stock.symbol}
            symbol={stock.symbol}
            name={stock.name}
            isFavorite={favorites.includes(stock.symbol)}
            onToggleFavorite={toggleFavorite}
            onBuy={onSelectStock}
          />
        ))
      ) : (
        <div className="p-10 text-center text-sm text-gray-500">
          No stocks found.
        </div>
      )}

      {/* Footer */}
      <div className="border-t border-gray-100 px-4 py-3">
        <p className="text-xs text-gray-400">
          Showing {filteredStocks.length} of {STOCKS.length} stocks
        </p>
      </div>
    </section>
  );
}
