"use client";

import { useMarketStore } from "@/stores/market.store";

export function MarketFeedDebug() {
  const prices = useMarketStore((state) => state.prices);

  const tickCount = useMarketStore((state) => state.tickCount);

  return (
    <div className="space-y-3 p-6">
      <h1 className="text-xl font-bold">Market Feed Debug</h1>

      <p>Total ticks: {tickCount}</p>

      <div className="space-y-2">
        {Object.values(prices).map((stock) => (
          <div key={stock.symbol} className="flex justify-between border-b p-2">
            <span>{stock.symbol}</span>

            <span>₹{(stock.pricePaise / 100).toFixed(2)}</span>

            <span
              className={
                stock.direction === "UP"
                  ? "text-green-600"
                  : stock.direction === "DOWN"
                    ? "text-red-600"
                    : "text-gray-500"
              }
            >
              {stock.changePercent.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
