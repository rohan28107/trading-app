"use client";

import { useMemo } from "react";
import { usePortfolioStore } from "@/stores/portfolio.store";
import { useMarketStore } from "@/stores/market.store";
import {
  calculateHoldingMetrics,
  calculatePortfolioSummary,
} from "@/lib/holdings";

export function usePortfolioSummary() {
  const holdings = usePortfolioStore((state) => state.holdings);

  // Subscribe only to prices of stocks that we own.
  const heldPriceSignature = useMarketStore((state) =>
    holdings
      .map((holding) => state.prices[holding.symbol].pricePaise)
      .join(","),
  );

  const summary = useMemo(() => {
    const holdingsWithMetrics = holdings.map((holding) => {
      const currentPrice =
        useMarketStore.getState().prices[holding.symbol].pricePaise;

      return calculateHoldingMetrics(holding, currentPrice);
    });

    return calculatePortfolioSummary(holdingsWithMetrics);
  }, [holdings, heldPriceSignature]);

  return summary;
}
