"use client";

import { memo } from "react";

import { Star, TrendingUp, TrendingDown } from "lucide-react";

import { useStockPrice } from "@/hooks/useStockPrice";

import { formatCurrency, formatPercentage } from "@/lib/formatters";

import type { StockSymbol } from "@/types/stock.types";

interface StockRowProps {
  symbol: StockSymbol;
  name: string;
  isFavorite: boolean;
  onToggleFavorite: (symbol: StockSymbol) => void;
  onBuy: (symbol: StockSymbol) => void;
}

export const StockRow = memo(function StockRow({
  symbol,
  name,
  isFavorite,
  onToggleFavorite,
  onBuy,
}: StockRowProps) {
  const stock = useStockPrice(symbol);

  const isPositive = stock.changePaise >= 0;

  const priceColor =
    stock.direction === "UP"
      ? "text-green-700"
      : stock.direction === "DOWN"
        ? "text-red-700"
        : "text-gray-900";

  return (
    <div className="grid grid-cols-[1.5fr_1fr_1fr_auto] items-center gap-3 border-b border-gray-100 px-4 py-4 transition-colors hover:bg-gray-50 sm:grid-cols-[1.7fr_1fr_1fr_1fr_auto]">
      {/* Stock details */}
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-gray-900">{symbol}</p>

        <p className="truncate text-xs text-gray-500">{name}</p>
      </div>

      {/* LTP */}
      <div>
        <p
          key={`${stock.updatedAt}-${stock.pricePaise}`}
          className={`text-sm font-semibold ${priceColor} ${
            stock.direction === "UP"
              ? "price-up"
              : stock.direction === "DOWN"
                ? "price-down"
                : ""
          }`}
        >
          {formatCurrency(stock.pricePaise)}
        </p>

        <p className="text-[10px] text-gray-400">LTP</p>
      </div>

      {/* Change */}
      <div className="hidden sm:block">
        <p
          className={`text-sm font-medium ${
            isPositive ? "text-green-700" : "text-red-700"
          }`}
        >
          {isPositive ? "+" : ""}
          {formatCurrency(stock.changePaise)}
        </p>

        <p className="text-[10px] text-gray-400">Change</p>
      </div>

      {/* Change percentage */}
      <div>
        <span
          className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold ${
            isPositive ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          }`}
        >
          {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}

          {formatPercentage(stock.changePercent)}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onToggleFavorite(symbol)}
          aria-label={`Toggle ${symbol} favourite`}
          className="rounded-md p-2 hover:bg-gray-100"
        >
          <Star
            size={17}
            className={
              isFavorite ? "fill-yellow-400 text-yellow-500" : "text-gray-400"
            }
          />
        </button>

        <button
          onClick={() => onBuy(symbol)}
          className="rounded-md bg-gray-900 px-3 py-2 text-xs font-semibold text-white hover:bg-gray-700"
        >
          Buy
        </button>
      </div>
    </div>
  );
});
