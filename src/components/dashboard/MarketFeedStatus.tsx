"use client";

import { Activity, Radio } from "lucide-react";
import { useMarketStats } from "@/hooks/useMarketStats";

export default function MarketFeedStatus() {
  const { tickCount, lastUpdatedText, isLive } = useMarketStats();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5">
        <span
          className={`h-2 w-2 rounded-full ${
            isLive ? "animate-pulse bg-green-500" : "bg-gray-400"
          }`}
        />

        <span className="text-xs font-semibold text-green-700">
          {isLive ? "LIVE MARKET" : "CONNECTING"}
        </span>
      </div>

      <div className="flex items-center gap-1.5 text-xs text-gray-500">
        <Activity size={14} />
        <span>{tickCount.toLocaleString("en-IN")} ticks</span>
      </div>

      <div className="flex items-center gap-1.5 text-xs text-gray-500">
        <Radio size={14} />
        <span>Updated: {lastUpdatedText}</span>
      </div>
    </div>
  );
}
