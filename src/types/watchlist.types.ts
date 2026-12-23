import type { StockSymbol } from "./stock.types";

export interface Watchlist {
  id: string;
  name: string;
  symbols: StockSymbol[];
  createdAt: number;
}

export interface WatchlistStore {
  watchlists: Watchlist[];
  activeWatchlistId: string;

  setActiveWatchlist: (id: string) => void;
  createWatchlist: (name: string) => void;
  renameWatchlist: (id: string, name: string) => void;
  deleteWatchlist: (id: string) => void;

  addStock: (symbol: StockSymbol) => void;
  removeStock: (symbol: StockSymbol) => void;

  reorderStocks: (activeSymbol: StockSymbol, overSymbol: StockSymbol) => void;
}
