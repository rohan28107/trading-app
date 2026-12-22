"use client";

import { useMarketStore } from "@/stores/market.store";
import { useMemo } from "react";

export function useMarketStats() {
  const tickCount = useMarketStore((state) => state.tickCount);

  const latestUpdatedAt = useMarketStore((state) => {
    let latest = 0;

    Object.values(state.prices).forEach((quote) => {
      latest = Math.max(latest, quote.updatedAt);
    });

    return latest;
  });

  const lastUpdatedText = useMemo(() => {
    if (!latestUpdatedAt) return "Waiting for updates";

    return new Date(latestUpdatedAt).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }, [latestUpdatedAt]);

  return {
    tickCount,
    latestUpdatedAt,
    lastUpdatedText,
    isLive: latestUpdatedAt > 0,
  };
}
