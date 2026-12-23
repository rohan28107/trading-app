"use client";

import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

import type { PriceAlert } from "@/types/alert.types";
import { formatCurrency } from "@/lib/formatters";

interface AlertToastProps {
  alert: PriceAlert;
  onDismiss: (id: string) => void;
}

export default function AlertToast({ alert, onDismiss }: AlertToastProps) {
  useEffect(() => {
    const timeout = setTimeout(() => {
      onDismiss(alert.id);
    }, 5000);

    return () => clearTimeout(timeout);
  }, [alert.id, onDismiss]);

  return (
    <div className="flex w-full items-start gap-3 rounded-xl border border-green-200 bg-white p-4 shadow-lg">
      <CheckCircle2 className="mt-0.5 shrink-0 text-green-600" size={22} />

      <div className="min-w-0 flex-1">
        <p className="font-semibold text-gray-900">Price alert triggered!</p>

        <p className="mt-1 text-sm text-gray-600">
          {alert.symbol} crossed your{" "}
          {alert.direction === "ABOVE" ? "upper" : "lower"} target of{" "}
          <strong>{formatCurrency(alert.targetPricePaise)}</strong>.
        </p>
      </div>

      <button
        type="button"
        onClick={() => onDismiss(alert.id)}
        aria-label="Dismiss notification"
        className="shrink-0 text-gray-400 hover:text-gray-700"
      >
        <X size={18} />
      </button>
    </div>
  );
}
