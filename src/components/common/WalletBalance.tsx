"use client";

import { Wallet } from "lucide-react";

import { usePortfolioStore } from "@/stores/portfolio.store";
import { formatCurrency } from "@/lib/formatters";

export default function WalletBalance() {
  const balancePaise = usePortfolioStore((state) => state.balancePaise);

  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
      <Wallet size={18} className="text-gray-500" />

      <div>
        <p className="text-xs text-gray-500">Available Balance</p>

        <p className="text-sm font-semibold text-gray-900">
          {formatCurrency(balancePaise)}
        </p>
      </div>
    </div>
  );
}
