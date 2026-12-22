import { Activity, TrendingUp } from "lucide-react";

import MarketFeedStatus from "./MarketFeedStatus";

const summary = [
  {
    label: "Tracked Stocks",
    value: "10",
    description: "Available stocks",
    icon: Activity,
  },
  {
    label: "Market Status",
    value: "SIMULATED",
    description: "Mock market feed",
    icon: TrendingUp,
  },
];

export function MarketSummary() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {summary.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="rounded-xl border border-gray-200 bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">{item.label}</p>

              <Icon size={19} className="text-gray-400" />
            </div>

            <p className="mt-3 text-xl font-bold text-gray-900">{item.value}</p>

            <p className="mt-1 text-xs text-gray-400">{item.description}</p>
          </div>
        );
      })}

      {/* Dynamic Market Feed Card */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <h3 className="mb-3 text-sm font-medium text-gray-500">Market Feed</h3>

        <MarketFeedStatus />
      </div>
    </div>
  );
}
