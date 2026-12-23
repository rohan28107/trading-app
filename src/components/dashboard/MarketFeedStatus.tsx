"use client";

import { useSyncExternalStore } from "react";
import { useMarketStats } from "@/hooks/useMarketStats";

const subscribe = () => () => {};

const getClientSnapshot = () => true;

const getServerSnapshot = () => false;

export default function MarketFeedStatus() {
  const { isLive, tickCount, latestUpdatedAt } = useMarketStats();

  const isClient = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const showLive = isClient && isLive;

  const formattedTime =
    showLive && latestUpdatedAt
      ? new Date(latestUpdatedAt).toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      : "--:--:--";

  return (
    <div className="flex items-center gap-3">
      <span
        className={`h-2 w-2 rounded-full ${
          showLive ? "bg-green-500" : "bg-gray-400"
        }`}
      />

      <span className="text-sm font-medium">
        {showLive ? "LIVE" : "CONNECTING"}
      </span>

      <span className="text-xs text-gray-500">{formattedTime}</span>

      <span className="text-xs text-gray-500">
        Ticks: {isClient ? tickCount : 0}
      </span>
    </div>
  );
}
