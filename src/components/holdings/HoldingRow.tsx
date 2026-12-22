"use client";

import { memo } from "react";
import { useHoldingMetrics } from "@/hooks/useHoldingMetrics";
import { formatCurrency, formatPercentage } from "@/lib/formatters";
import type { Holding } from "@/types/portfolio.types";

interface HoldingRowProps {
  holding: Holding;
  onSelect: (symbol: Holding["symbol"]) => void;
}

function HoldingRow({ holding, onSelect }: HoldingRowProps) {
  const metrics = useHoldingMetrics(holding);

  const isProfit = metrics.pnlPaise >= 0;

  return (
    <tr
      onClick={() => onSelect(holding.symbol)}
      className="cursor-pointer border-b border-gray-100 transition-colors hover:bg-gray-50"
    >
      <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-900">
        {holding.symbol}
      </td>

      <td className="px-5 py-4 text-gray-700">{holding.quantity}</td>

      <td className="whitespace-nowrap px-5 py-4 text-gray-700">
        {formatCurrency(holding.averagePricePaise)}
      </td>

      <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-900">
        {formatCurrency(metrics.currentPricePaise)}
      </td>

      <td className="whitespace-nowrap px-5 py-4 text-gray-700">
        {formatCurrency(metrics.currentValuePaise)}
      </td>

      <td
        className={`whitespace-nowrap px-5 py-4 font-medium ${
          isProfit ? "text-green-600" : "text-red-600"
        }`}
      >
        {isProfit ? "+" : ""}
        {formatCurrency(metrics.pnlPaise)}
      </td>

      <td
        className={`whitespace-nowrap px-5 py-4 font-medium ${
          isProfit ? "text-green-600" : "text-red-600"
        }`}
      >
        {formatPercentage(metrics.pnlPercent)}
      </td>
    </tr>
  );
}

export default memo(HoldingRow);
