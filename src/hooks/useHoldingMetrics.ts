"use client";

import { useMemo } from "react";
import { useStockPrice } from "@/hooks/useStockPrice";
import { calculateHoldingMetrics } from "@/lib/holdings";
import type { Holding } from "@/types/portfolio.types";

export function useHoldingMetrics(holding: Holding) {
  const quote = useStockPrice(holding.symbol);

  const metrics = useMemo(() => {
    return calculateHoldingMetrics(holding, quote.pricePaise);
  }, [holding, quote.pricePaise]);

  return metrics;
}
