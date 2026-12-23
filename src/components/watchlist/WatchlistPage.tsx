"use client";

import { useState } from "react";
import { ChevronDown, Plus, Search } from "lucide-react";

import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import type { DragEndEvent } from "@dnd-kit/core";

import { STOCKS } from "@/constants/stocks";
import { useWatchlistStore } from "@/stores/watchlist.store";
import type { StockSymbol } from "@/types/stock.types";

import { AppHeader } from "@/components/common/AppHeader";
import MobileBottomNav from "@/components/common/MobileBottomNav";
import SortableWatchlistRow from "./SortableWatchlistRow";

export default function WatchlistPage() {
  const [newWatchlistName, setNewWatchlistName] = useState("");
  const [selectedStock, setSelectedStock] = useState("");
  const [search, setSearch] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const watchlists = useWatchlistStore((state) => state.watchlists);
  const activeWatchlistId = useWatchlistStore(
    (state) => state.activeWatchlistId,
  );

  const setActiveWatchlist = useWatchlistStore(
    (state) => state.setActiveWatchlist,
  );
  const createWatchlist = useWatchlistStore((state) => state.createWatchlist);
  const deleteWatchlist = useWatchlistStore((state) => state.deleteWatchlist);
  const addStock = useWatchlistStore((state) => state.addStock);
  const removeStock = useWatchlistStore((state) => state.removeStock);
  const reorderStocks = useWatchlistStore((state) => state.reorderStocks);

  const activeWatchlist = watchlists.find(
    (item) => item.id === activeWatchlistId,
  );

  const symbols = activeWatchlist?.symbols ?? [];

  const availableStocks = STOCKS.filter(
    (stock) => !symbols.includes(stock.symbol),
  );

  const query = search.trim().toLowerCase();

  const filteredSymbols = query
    ? symbols.filter((symbol) => {
        const stock = STOCKS.find((item) => item.symbol === symbol);

        return (
          symbol.toLowerCase().includes(query) ||
          (stock?.name.toLowerCase().includes(query) ?? false)
        );
      })
    : symbols;

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleCreateWatchlist = () => {
    const name = newWatchlistName.trim();

    if (!name) return;

    createWatchlist(name);

    setNewWatchlistName("");
    setIsCreateModalOpen(false);
    setSearch("");
  };

  const handleAddStock = () => {
    if (!selectedStock) return;

    addStock(selectedStock as StockSymbol);
    setSelectedStock("");
  };

  const handleDragEnd = (event: DragEndEvent) => {
    // Reorder only when the complete list is visible.
    if (search.trim()) return;

    const { active, over } = event;

    if (!over || active.id === over.id) return;

    reorderStocks(active.id as StockSymbol, over.id as StockSymbol);
  };

  return (
    <>
      <AppHeader />

      <main className="mx-auto min-h-screen max-w-7xl space-y-6 bg-gray-50 px-4 py-6 pb-28 md:px-6 md:pb-8">
        {/* Page heading */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Watchlists</h1>
          <p className="mt-1 text-sm text-gray-600">
            Organize and track your favourite stocks.
          </p>
        </div>

        {/* Watchlist tabs */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 overflow-x-auto border-b border-gray-200">
            {watchlists.map((watchlist) => (
              <button
                key={watchlist.id}
                type="button"
                onClick={() => {
                  setActiveWatchlist(watchlist.id);
                  setSearch("");
                }}
                className={`shrink-0 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                  activeWatchlistId === watchlist.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {watchlist.name}
                <span className="ml-2 text-xs opacity-70">
                  {watchlist.symbols.length}
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="flex shrink-0 items-center gap-1 px-3 py-3 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              <Plus size={16} />
              New Watchlist
            </button>
          </div>

          {/* Separate add-stock picker */}
          <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <select
                value={selectedStock}
                onChange={(event) => setSelectedStock(event.target.value)}
                className="w-full appearance-none rounded-lg border border-gray-300 bg-white px-3 py-3 pr-10 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select a stock to add...</option>

                {availableStocks.map((stock) => (
                  <option key={stock.symbol} value={stock.symbol}>
                    {stock.symbol} - {stock.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
              />
            </div>

            <button
              type="button"
              onClick={handleAddStock}
              disabled={!selectedStock}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={17} />
              Add stock
            </button>
          </div>

          {/* Delete current watchlist */}
          {watchlists.length > 1 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => deleteWatchlist(activeWatchlistId)}
                className="text-sm font-medium text-red-600 hover:text-red-700"
              >
                Delete current watchlist
              </button>
            </div>
          )}
        </section>

        {/* Selected watchlist */}
        <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          {/* Watchlist title + search */}
          <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {activeWatchlist?.name}
              </h2>

              <p className="mt-1 text-sm text-gray-600">
                {symbols.length} stocks
                {search.trim() && ` · ${filteredSymbols.length} matching`}
                {!search.trim() &&
                  " · Drag to reorder, or focus a drag handle and use the arrow keys."}
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search stocks..."
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 outline-none placeholder:text-gray-500 focus:border-blue-500"
              />
            </div>
          </div>

          {filteredSymbols.length > 0 ? (
            <>
              <div className="grid grid-cols-[auto_1.5fr_1fr_auto] gap-3 bg-gray-50 px-4 py-3 text-xs font-medium text-gray-600">
                <span>Move</span>
                <span>Stock</span>
                <span>Price / Change</span>
                <span>Action</span>
              </div>

              <DndContext
                id="watchlist-dnd"
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={filteredSymbols}
                  strategy={verticalListSortingStrategy}
                >
                  {filteredSymbols.map((symbol) => {
                    const stock = STOCKS.find((item) => item.symbol === symbol);

                    if (!stock) return null;

                    return (
                      <SortableWatchlistRow
                        key={symbol}
                        symbol={symbol}
                        name={stock.name}
                        onRemove={removeStock}
                      />
                    );
                  })}
                </SortableContext>
              </DndContext>
            </>
          ) : (
            <div className="px-4 py-12 text-center">
              <p className="font-medium text-gray-800">
                {symbols.length === 0
                  ? "This watchlist is empty"
                  : "No matching stocks found"}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                {symbols.length === 0
                  ? "Select a stock above to add it to this watchlist."
                  : "Try searching with another stock name or symbol."}
              </p>
            </div>
          )}
        </section>
      </main>

      {isCreateModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsCreateModalOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-watchlist-title"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <h2
              id="create-watchlist-title"
              className="text-xl font-bold text-gray-900"
            >
              Create new watchlist
            </h2>

            <p className="mt-1 text-sm text-gray-600">
              Give your watchlist a name to organize your stocks.
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleCreateWatchlist();
              }}
              className="mt-5 space-y-4"
            >
              <div>
                <label
                  htmlFor="watchlist-name"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Watchlist name
                </label>

                <input
                  id="watchlist-name"
                  type="text"
                  autoFocus
                  value={newWatchlistName}
                  onChange={(event) => setNewWatchlistName(event.target.value)}
                  placeholder="e.g. Long Term Investments"
                  maxLength={30}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreateModalOpen(false);
                    setNewWatchlistName("");
                  }}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={!newWatchlistName.trim()}
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Create watchlist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <MobileBottomNav />
    </>
  );
}
