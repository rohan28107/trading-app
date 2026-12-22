"use client";

import { usePortfolioSummary } from "@/hooks/usePortfolioSummary";
import { formatCurrency, formatPercentage } from "@/lib/formatters";

function SummaryCard({
  title,
  value,
  subtitle,
  valueClassName = "text-gray-900",
}: {
  title: string;
  value: string;
  subtitle?: string;
  valueClassName?: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-sm font-medium text-gray-500">{title}</p>

      <p className={`mt-3 text-2xl font-semibold ${valueClassName}`}>{value}</p>

      {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
    </div>
  );
}

export function HoldingsSummary() {
  const summary = usePortfolioSummary();

  const isProfit = summary.totalPnlPaise >= 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <SummaryCard
        title="Total Invested"
        value={formatCurrency(summary.totalInvestedPaise)}
      />

      <SummaryCard
        title="Current Value"
        value={formatCurrency(summary.currentValuePaise)}
      />

      <SummaryCard
        title="Total P&L"
        value={formatCurrency(summary.totalPnlPaise)}
        subtitle={formatPercentage(summary.totalPnlPercent)}
        valueClassName={isProfit ? "text-green-600" : "text-red-600"}
      />
    </div>
  );
}
