"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { STOCKS } from "@/constants/stocks";
import { useAlertStore } from "@/stores/alert.store";
import { useStockPrice } from "@/hooks/useStockPrice";

import {
  alertSchema,
  type AlertFormValues,
} from "@/lib/validations/alert.schema";

import type { StockSymbol } from "@/types/stock.types";
import { formatCurrency } from "@/lib/formatters";

interface CreateAlertFormProps {
  onSuccess?: () => void;
}

export default function CreateAlertForm({ onSuccess }: CreateAlertFormProps) {
  const createAlert = useAlertStore((state) => state.createAlert);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AlertFormValues>({
    resolver: zodResolver(alertSchema),
    defaultValues: {
      symbol: STOCKS[0].symbol,
      targetPrice: "",
      direction: "ABOVE",
    },
  });

  const selectedSymbol = watch("symbol") as StockSymbol;
  const quote = useStockPrice(selectedSymbol);

  const onSubmit = (values: AlertFormValues) => {
    const targetPricePaise = Math.round(Number(values.targetPrice) * 100);

    if (!Number.isSafeInteger(targetPricePaise) || targetPricePaise <= 0) {
      return;
    }

    createAlert(
      values.symbol as StockSymbol,
      targetPricePaise,
      values.direction,
    );

    reset();
    onSuccess?.();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-xl border border-gray-200 bg-white p-5"
    >
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Create price alert
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Get notified when a stock reaches your target price.
        </p>
      </div>

      {/* Stock selection */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Select stock
        </label>

        <select
          {...register("symbol")}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900"
        >
          {STOCKS.map((stock) => (
            <option key={stock.symbol} value={stock.symbol}>
              {stock.symbol} - {stock.name}
            </option>
          ))}
        </select>

        <p className="mt-2 text-sm text-gray-500">
          Current price: {formatCurrency(quote.pricePaise)}
        </p>

        {errors.symbol && (
          <p className="mt-1 text-sm text-red-500">{errors.symbol.message}</p>
        )}
      </div>

      {/* Target price */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Target price (₹)
        </label>

        <input
          type="number"
          step="0.01"
          min="0.01"
          placeholder="Enter target price"
          {...register("targetPrice")}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400"
        />

        {errors.targetPrice && (
          <p className="mt-1 text-sm text-red-500">
            {errors.targetPrice.message}
          </p>
        )}
      </div>

      {/* Alert direction */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Trigger condition
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 p-3">
            <input
              type="radio"
              value="ABOVE"
              {...register("direction")}
              className="text-sm font-medium text-gray-700"
            />
            <span className="text-sm font-medium">Price goes above</span>
          </label>

          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 p-3">
            <input
              type="radio"
              value="BELOW"
              {...register("direction")}
              className="text-sm font-medium text-gray-700"
            />
            <span className="text-sm font-medium">Price goes below</span>
          </label>
        </div>

        {errors.direction && (
          <p className="mt-1 text-sm text-red-500">
            {errors.direction.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
      >
        Create alert
      </button>
    </form>
  );
}
