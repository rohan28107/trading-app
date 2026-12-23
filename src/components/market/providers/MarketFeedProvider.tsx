"use client";

import type { ReactNode } from "react";

import { useMarketFeed } from "@/hooks/useMarketFeed";

interface MarketFeedProviderProps {
  children: ReactNode;
}

export function MarketFeedProvider({ children }: MarketFeedProviderProps) {
  useMarketFeed();

  return <>{children}</>;
}
