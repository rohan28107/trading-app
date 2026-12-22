import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Watchlist, WatchlistStore } from "@/types/watchlist.types";

const DEFAULT_WATCHLIST_ID = "default-watchlist";

const initialWatchlist: Watchlist = {
  id: DEFAULT_WATCHLIST_ID,
  name: "My Watchlist",
  symbols: ["RELIANCE", "TCS", "INFY"],
  createdAt: Date.now(),
};

export const useWatchlistStore = create<WatchlistStore>()(
  persist(
    (set, get) => ({
      watchlists: [initialWatchlist],
      activeWatchlistId: DEFAULT_WATCHLIST_ID,

      setActiveWatchlist: (id) => {
        const exists = get().watchlists.some(
          (watchlist) => watchlist.id === id,
        );

        if (exists) {
          set({ activeWatchlistId: id });
        }
      },

      createWatchlist: (name) => {
        const trimmedName = name.trim();

        if (!trimmedName) return;

        const newWatchlist: Watchlist = {
          id: crypto.randomUUID(),
          name: trimmedName,
          symbols: [],
          createdAt: Date.now(),
        };

        set((state) => ({
          watchlists: [...state.watchlists, newWatchlist],
          activeWatchlistId: newWatchlist.id,
        }));
      },

      renameWatchlist: (id, name) => {
        const trimmedName = name.trim();

        if (!trimmedName) return;

        set((state) => ({
          watchlists: state.watchlists.map((watchlist) =>
            watchlist.id === id
              ? { ...watchlist, name: trimmedName }
              : watchlist,
          ),
        }));
      },

      deleteWatchlist: (id) => {
        const state = get();

        if (state.watchlists.length <= 1) return;

        const updatedWatchlists = state.watchlists.filter(
          (watchlist) => watchlist.id !== id,
        );

        const nextActiveId =
          state.activeWatchlistId === id
            ? updatedWatchlists[0].id
            : state.activeWatchlistId;

        set({
          watchlists: updatedWatchlists,
          activeWatchlistId: nextActiveId,
        });
      },

      addStock: (symbol) => {
        set((state) => ({
          watchlists: state.watchlists.map((watchlist) => {
            if (watchlist.id !== state.activeWatchlistId) {
              return watchlist;
            }

            if (watchlist.symbols.includes(symbol)) {
              return watchlist;
            }

            return {
              ...watchlist,
              symbols: [...watchlist.symbols, symbol],
            };
          }),
        }));
      },

      removeStock: (symbol) => {
        set((state) => ({
          watchlists: state.watchlists.map((watchlist) => {
            if (watchlist.id !== state.activeWatchlistId) {
              return watchlist;
            }

            return {
              ...watchlist,
              symbols: watchlist.symbols.filter((item) => item !== symbol),
            };
          }),
        }));
      },
    }),
    {
      name: "trading-app-watchlists",
    },
  ),
);
