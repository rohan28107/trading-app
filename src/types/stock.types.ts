import type { STOCKS } from "@/constants/stocks";

export type StockSymbol = (typeof STOCKS)[number]["symbol"];

export type PriceDirection = "UP" | "DOWN" | "UNCHANGED";

export interface PriceTick {
  symbol: StockSymbol;
  pricePaise: number;
  updatedAt: number;
}

export interface StockQuote {
  symbol: StockSymbol;

  // All financial values are in paise.
  pricePaise: number;
  previousClosePaise: number;

  changePaise: number;
  changePercent: number;

  direction: PriceDirection;

  updatedAt: number;
}

export interface MarketStore {
  prices: Record<StockSymbol, StockQuote>;

  tickCount: number;

  applyTick: (symbol: StockSymbol, newPricePaise: number) => void;
  applyTicks: (ticks: PriceTick[]) => void;
}
