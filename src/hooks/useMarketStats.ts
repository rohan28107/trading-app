"use client";

import { useMarketStore } from "@/stores/market.store";

export function useMarketStats() {
  const tickCount = useMarketStore((state) => state.tickCount);

  const latestUpdatedAt = useMarketStore((state) => {
    let latest = 0;

    Object.values(state.prices).forEach((quote) => {
      latest = Math.max(latest, quote.updatedAt);
    });

    return latest;
  });

  return {
    tickCount,
    latestUpdatedAt,
    isLive: latestUpdatedAt > 0,
  };
}
