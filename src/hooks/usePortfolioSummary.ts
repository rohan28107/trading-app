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

  const prices = useMarketStore((state) => state.prices);

  const summary = useMemo(() => {
    const holdingsWithMetrics = holdings.map((holding) => {
      const quote = prices[holding.symbol];

      return calculateHoldingMetrics(holding, quote.pricePaise);
    });

    return calculatePortfolioSummary(holdingsWithMetrics);
  }, [holdings, prices]);

  return summary;
}
