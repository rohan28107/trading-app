"use client";

import { useEffect } from "react";

import { startMockMarketFeed, stopMockMarketFeed } from "@/api/mockMarketFeed";

export function useMarketFeed(): void {
  useEffect(() => {
    startMockMarketFeed();

    return () => {
      stopMockMarketFeed();
    };
  }, []);
}
