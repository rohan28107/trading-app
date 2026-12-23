"use client";

import { useEffect } from "react";
import { CheckCircle, XCircle, X } from "lucide-react";
import { useTradeToastStore } from "@/stores/tradeToast.store";

export default function TradeToastContainer() {
  const toasts = useTradeToastStore((state) => state.toasts);
  const removeToast = useTradeToastStore((state) => state.removeToast);

  useEffect(() => {
    const timers = toasts.map((toast) =>
      setTimeout(() => removeToast(toast.id), 5000),
    );

    return () => timers.forEach(clearTimeout);
  }, [toasts, removeToast]);

  return (
    <div className="fixed right-4 top-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 rounded-xl border bg-white p-4 shadow-lg ${
            toast.type === "success" ? "border-green-200" : "border-red-200"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle className="mt-0.5 shrink-0 text-green-600" />
          ) : (
            <XCircle className="mt-0.5 shrink-0 text-red-600" />
          )}

          <p className="flex-1 text-sm font-medium text-gray-900">
            {toast.message}
          </p>

          <button
            onClick={() => removeToast(toast.id)}
            className="text-gray-500 hover:text-gray-900"
            aria-label="Dismiss notification"
          >
            <X size={18} />
          </button>
        </div>
      ))}
    </div>
  );
}
