import { Wallet } from "lucide-react";

import { formatCurrency } from "@/lib/formatters";

const INITIAL_BALANCE = 100000000;

export function WalletBalance() {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
      <Wallet size={18} className="text-gray-500" />

      <div>
        <p className="text-[10px] text-gray-500">Available Balance</p>

        <p className="text-sm font-semibold text-gray-900">
          {formatCurrency(INITIAL_BALANCE)}
        </p>
      </div>
    </div>
  );
}
