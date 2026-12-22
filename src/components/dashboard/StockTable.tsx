"use client";

import { useCallback, useMemo, useState } from "react";

import { STOCKS } from "@/constants/stocks";
import { useWatchlistStore } from "@/stores/watchlist.store";
import type { StockSymbol } from "@/types/stock.types";

import { StockRow } from "./StockRow";

interface StockTableProps {
  onSelectStock: (symbol: StockSymbol) => void;
  watchlistOnly?: boolean;
}

export default function StockTable({
  onSelectStock,
  watchlistOnly = false,
}: StockTableProps) {
  const [search, setSearch] = useState("");

  const watchlists = useWatchlistStore((state) => state.watchlists);

  const activeWatchlistId = useWatchlistStore(
    (state) => state.activeWatchlistId,
  );

  const addStock = useWatchlistStore((state) => state.addStock);

  const removeStock = useWatchlistStore((state) => state.removeStock);

  const activeWatchlist = watchlists.find(
    (item) => item.id === activeWatchlistId,
  );

  const favoriteSymbols = activeWatchlist?.symbols ?? [];

  const toggleFavorite = useCallback(
    (symbol: StockSymbol) => {
      if (favoriteSymbols.includes(symbol)) {
        removeStock(symbol);
      } else {
        addStock(symbol);
      }
    },
    [favoriteSymbols, addStock, removeStock],
  );

  const handleBuy = useCallback(
    (symbol: StockSymbol) => {
      onSelectStock(symbol);
    },
    [onSelectStock],
  );

  const filteredStocks = useMemo(() => {
    const availableStocks = watchlistOnly
      ? STOCKS.filter((stock) => favoriteSymbols.includes(stock.symbol))
      : STOCKS;

    const query = search.trim().toLowerCase();

    if (!query) return availableStocks;

    return availableStocks.filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(query) ||
        stock.name.toLowerCase().includes(query),
    );
  }, [search, watchlistOnly, favoriteSymbols]);

  return (
    <section className="rounded-xl border border-gray-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            {watchlistOnly ? "My Watchlist" : "Market Stocks"}
          </h2>

          <p className="text-sm text-gray-500">
            {watchlistOnly
              ? `${filteredStocks.length} stocks in this watchlist`
              : "Track and monitor market prices"}
          </p>
        </div>

        <input
          type="search"
          placeholder="Search stocks..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500 sm:max-w-xs"
        />
      </div>

      <div className="grid grid-cols-[1.5fr_1fr_1fr_auto] gap-2 border-b border-gray-100 bg-gray-50 px-4 py-3 text-xs font-medium text-gray-500 md:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
        <span>Stock</span>
        <span>Price</span>
        <span className="hidden md:block">Change</span>
        <span>Change %</span>
        <span>Action</span>
      </div>

      {filteredStocks.length > 0 ? (
        <div>
          {filteredStocks.map((stock) => (
            <StockRow
              key={stock.symbol}
              symbol={stock.symbol}
              name={stock.name}
              isFavorite={favoriteSymbols.includes(stock.symbol)}
              onToggleFavorite={toggleFavorite}
              onBuy={handleBuy}
            />
          ))}
        </div>
      ) : (
        <div className="px-4 py-12 text-center">
          <p className="font-medium text-gray-700">
            {watchlistOnly ? "Your watchlist is empty" : "No stocks found"}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            {watchlistOnly
              ? "Add stocks using the star icon in Markets."
              : "Try searching with another stock name or symbol."}
          </p>
        </div>
      )}
    </section>
  );
}
