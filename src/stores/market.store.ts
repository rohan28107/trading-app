import { create } from "zustand";

import { STOCKS } from "@/constants/stocks";

import type { MarketStore, StockQuote, StockSymbol } from "@/types/stock.types";

// Initialize prices for all stocks.
const initialPrices = Object.fromEntries(
  STOCKS.map((stock) => [
    stock.symbol,
    {
      symbol: stock.symbol,
      pricePaise: stock.initialPrice,
      previousClosePaise: stock.initialPrice,
      changePaise: 0,
      changePercent: 0,
      direction: "UNCHANGED",
      updatedAt: Date.now(),
    },
  ]),
) as Record<StockSymbol, StockQuote>;

export const useMarketStore = create<MarketStore>()((set) => ({
  prices: initialPrices,

  tickCount: 0,

  applyTick: (symbol, newPricePaise) => {
    set((state) => {
      const currentQuote = state.prices[symbol];

      if (!currentQuote) {
        return state;
      }

      const previousPrice = currentQuote.pricePaise;

      const changePaise = newPricePaise - currentQuote.previousClosePaise;

      const changePercent =
        (changePaise / currentQuote.previousClosePaise) * 100;

      const direction =
        newPricePaise > previousPrice
          ? "UP"
          : newPricePaise < previousPrice
            ? "DOWN"
            : "UNCHANGED";

      const updatedQuote: StockQuote = {
        ...currentQuote,
        pricePaise: newPricePaise,
        changePaise,
        changePercent,
        direction,
        updatedAt: Date.now(),
      };

      return {
        prices: {
          ...state.prices,
          [symbol]: updatedQuote,
        },

        tickCount: state.tickCount + 1,
      };
    });
  },

  applyTicks: (ticks) =>
    set((state) => {
      if (ticks.length === 0) {
        return state;
      }

      const updatedPrices = { ...state.prices };

      for (const tick of ticks) {
        const previousQuote = updatedPrices[tick.symbol];

        const changePaise = tick.pricePaise - previousQuote.previousClosePaise;

        const changePercent =
          previousQuote.previousClosePaise > 0
            ? (changePaise / previousQuote.previousClosePaise) * 100
            : 0;

        const direction =
          tick.pricePaise > previousQuote.pricePaise
            ? "UP"
            : tick.pricePaise < previousQuote.pricePaise
              ? "DOWN"
              : "UNCHANGED";

        updatedPrices[tick.symbol] = {
          ...previousQuote,
          pricePaise: tick.pricePaise,
          changePaise,
          changePercent,
          direction,
          updatedAt: tick.updatedAt,
        };
      }

      return {
        prices: updatedPrices,
        tickCount: state.tickCount + ticks.length,
      };
    }),
}));
