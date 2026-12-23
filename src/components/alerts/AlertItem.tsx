"use client";

import { Trash2, TrendingUp, TrendingDown } from "lucide-react";

import type { PriceAlert } from "@/types/alert.types";
import { useAlertStore } from "@/stores/alert.store";
import { useStockPrice } from "@/hooks/useStockPrice";
import { formatCurrency } from "@/lib/formatters";

interface AlertItemProps {
  alert: PriceAlert;
}

export default function AlertItem({ alert }: AlertItemProps) {
  const deleteAlert = useAlertStore((state) => state.deleteAlert);

  const quote = useStockPrice(alert.symbol);

  const isAbove = alert.direction === "ABOVE";
  const isTriggered = alert.status === "TRIGGERED";

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            isAbove ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
          }`}
        >
          {isAbove ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
        </div>

        <div className="min-w-0">
          <p className="font-semibold text-gray-900">{alert.symbol}</p>

          <p className="mt-1 text-sm text-gray-500">
            {isAbove ? "Above" : "Below"}{" "}
            {formatCurrency(alert.targetPricePaise)}
          </p>

          <p className="mt-1 text-xs text-gray-500">
            Current price: {formatCurrency(quote.pricePaise)}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            isTriggered
              ? "bg-green-100 text-green-700"
              : "bg-blue-100 text-blue-700"
          }`}
        >
          {isTriggered ? "Triggered" : "Active"}
        </span>

        <button
          type="button"
          onClick={() => deleteAlert(alert.id)}
          aria-label={`Delete ${alert.symbol} alert`}
          className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
