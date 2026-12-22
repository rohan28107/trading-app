"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { useWatchlistStore } from "@/stores/watchlist.store";
import type { StockSymbol } from "@/types/stock.types";

import { AppHeader } from "@/components/common/AppHeader";
import MobileBottomNav from "@/components/common/MobileBottomNav";
import StockTable from "@/components/dashboard/StockTable";

export default function WatchlistPage() {
  const [newWatchlistName, setNewWatchlistName] = useState("");

  const watchlists = useWatchlistStore((state) => state.watchlists);

  const activeWatchlistId = useWatchlistStore(
    (state) => state.activeWatchlistId,
  );

  const setActiveWatchlist = useWatchlistStore(
    (state) => state.setActiveWatchlist,
  );

  const createWatchlist = useWatchlistStore((state) => state.createWatchlist);

  const deleteWatchlist = useWatchlistStore((state) => state.deleteWatchlist);

  const handleCreateWatchlist = () => {
    if (!newWatchlistName.trim()) return;

    createWatchlist(newWatchlistName);
    setNewWatchlistName("");
  };

  const handleSelectStock = (symbol: StockSymbol) => {
    // Order ticket integration can be added here.
    console.log("Selected stock:", symbol);
  };

  const activeWatchlist = watchlists.find(
    (item) => item.id === activeWatchlistId,
  );

  return (
    <>
      <AppHeader />

      <main className="mx-auto min-h-screen max-w-7xl space-y-6 bg-gray-50 px-4 py-6 pb-28 md:px-6 md:pb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Watchlists</h1>

          <p className="mt-1 text-sm text-gray-500">
            Organize and track your favourite stocks.
          </p>
        </div>

        <section className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="w-full md:max-w-sm">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Select watchlist
              </label>

              <select
                value={activeWatchlistId}
                onChange={(event) => setActiveWatchlist(event.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                {watchlists.map((watchlist) => (
                  <option key={watchlist.id} value={watchlist.id}>
                    {watchlist.name} ({watchlist.symbols.length})
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => deleteWatchlist(activeWatchlistId)}
              disabled={watchlists.length <= 1}
              className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={16} />
              Delete watchlist
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-2 border-t border-gray-100 pt-4 sm:flex-row">
            <input
              type="text"
              value={newWatchlistName}
              onChange={(event) => setNewWatchlistName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleCreateWatchlist();
                }
              }}
              placeholder="Enter a new watchlist name"
              className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />

            <button
              onClick={handleCreateWatchlist}
              disabled={!newWatchlistName.trim()}
              className="flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={16} />
              Create watchlist
            </button>
          </div>
        </section>

        {activeWatchlist && (
          <StockTable onSelectStock={handleSelectStock} watchlistOnly />
        )}
      </main>

      <MobileBottomNav />
    </>
  );
}
