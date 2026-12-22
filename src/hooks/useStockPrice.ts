"use client";

import { useMarketStore } from "@/stores/market.store";

import type { StockSymbol } from "@/types/stock.types";

export function useStockPrice(symbol: StockSymbol) {
  return useMarketStore((state) => state.prices[symbol]);
}
