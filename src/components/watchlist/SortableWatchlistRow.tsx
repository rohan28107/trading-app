"use client";

import { memo } from "react";
import { GripVertical, Trash2, TrendingDown, TrendingUp } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { useStockPrice } from "@/hooks/useStockPrice";
import { formatCurrency, formatPercentage } from "@/lib/formatters";
import type { StockSymbol } from "@/types/stock.types";

interface Props {
  symbol: StockSymbol;
  name: string;
  onRemove: (symbol: StockSymbol) => void;
}

const SortableWatchlistRow = memo(function SortableWatchlistRow({
  symbol,
  name,
  onRemove,
}: Props) {
  const stock = useStockPrice(symbol);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: symbol });

  const isPositive = stock.changePaise >= 0;

  const priceColor =
    stock.direction === "UP"
      ? "text-green-700"
      : stock.direction === "DOWN"
        ? "text-red-700"
        : "text-gray-900";

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        zIndex: isDragging ? 10 : "auto",
        position: "relative",
      }}
      className="grid grid-cols-[auto_1.5fr_1fr_auto] items-center gap-3 border-b border-gray-100 bg-white px-4 py-4"
    >
      {/* Drag handle */}
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Reorder ${symbol}. Use arrow keys to move this stock.`}
        className="touch-none cursor-grab rounded-md p-2 text-gray-500 hover:bg-gray-100 active:cursor-grabbing"
      >
        <GripVertical size={20} />
      </button>

      {/* Stock details */}
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-gray-900">{symbol}</p>
        <p className="truncate text-xs text-gray-500">{name}</p>
      </div>

      {/* Live price */}
      <div>
        <p className={`text-sm font-semibold ${priceColor}`} aria-live="off">
          {formatCurrency(stock.pricePaise)}
        </p>

        <p className="text-xs text-gray-500">
          {isPositive ? "+" : ""}
          {formatPercentage(stock.changePercent)}
        </p>
      </div>

      {/* Remove */}
      <button
        type="button"
        onClick={() => onRemove(symbol)}
        aria-label={`Remove ${symbol} from watchlist`}
        className="rounded-md p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 size={17} />
      </button>
    </div>
  );
});

export default SortableWatchlistRow;
