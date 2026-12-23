"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useStockPrice } from "@/hooks/useStockPrice";
import { usePortfolioStore } from "@/stores/portfolio.store";
import { formatCurrency } from "@/lib/formatters";
import { useTradeToastStore } from "@/stores/tradeToast.store";

import {
  orderSchema,
  type OrderFormValues,
} from "@/lib/validations/order.schema";

import type { StockSymbol } from "@/types/stock.types";
import type { OrderSide } from "@/types/order.types";

interface OrderTicketProps {
  symbol: StockSymbol;
  mobileOpen?: boolean;
  onClose?: () => void;
}

export default function OrderTicket({
  symbol,
  mobileOpen = false,
  onClose,
}: OrderTicketProps) {
  const [side, setSide] = useState<OrderSide>("BUY");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const quote = useStockPrice(symbol);

  const balancePaise = usePortfolioStore((state) => state.balancePaise);

  const holdings = usePortfolioStore((state) => state.holdings);

  const executeOrder = usePortfolioStore((state) => state.executeOrder);

  const currentHolding = holdings.find((holding) => holding.symbol === symbol);

  const showToast = useTradeToastStore((state) => state.showToast);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      quantity: 1,
    },
  });

  const quantity = watch("quantity");

  const orderValuePaise = useMemo(() => {
    if (!quote || !Number.isFinite(quantity)) return 0;

    return Math.max(0, quantity) * quote.pricePaise;
  }, [quantity, quote]);

  useEffect(() => {
    setFeedback(null);
    reset({ quantity: 1 });
  }, [symbol, reset]);

  const onSubmit = (values: OrderFormValues) => {
    setFeedback(null);

    const result = executeOrder(
      symbol,
      side,
      values.quantity,
      quote.pricePaise,
    );

    showToast(
      result.success ? (side === "BUY" ? "buy" : "sell") : "error",
      result.message,
    );

    if (result.success) {
      reset({ quantity: 1 });
      onClose?.();
    }
  };

  const isBuy = side === "BUY";

  const canExecute = isBuy
    ? orderValuePaise <= balancePaise
    : (currentHolding?.quantity ?? 0) >= quantity;

  return (
    <section
      className={`rounded-xl border border-gray-200 bg-white p-4 ${
        mobileOpen
          ? "fixed inset-x-0 bottom-0 z-50 rounded-b-none shadow-2xl"
          : ""
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Order Ticket</h2>

          <p className="text-sm text-gray-500">{symbol}</p>
        </div>

        {mobileOpen && (
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-gray-500"
          >
            Close
          </button>
        )}
      </div>

      {/* Buy / Sell selector */}
      <div className="mb-4 grid grid-cols-2 rounded-lg bg-gray-100 p-1">
        <button
          type="button"
          onClick={() => {
            setSide("BUY");
            setFeedback(null);
          }}
          className={`rounded-md py-2 text-sm font-semibold ${
            isBuy ? "bg-green-600 text-white" : "text-gray-600"
          }`}
        >
          Buy
        </button>

        <button
          type="button"
          onClick={() => {
            setSide("SELL");
            setFeedback(null);
          }}
          className={`rounded-md py-2 text-sm font-semibold ${
            !isBuy ? "bg-red-600 text-white" : "text-gray-600"
          }`}
        >
          Sell
        </button>
      </div>

      {/* Live stock price */}
      <div className="mb-4 rounded-lg bg-gray-50 p-3">
        <p className="text-xs text-gray-500">Current Market Price</p>

        <p className="mt-1 text-xl font-bold text-gray-900">
          {formatCurrency(quote.pricePaise)}
        </p>

        <p className="mt-1 text-xs text-gray-500">
          {currentHolding
            ? `You own ${currentHolding.quantity} shares`
            : "You do not own this stock"}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Quantity */}
        <div className="mb-4">
          <label
            htmlFor="quantity"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Quantity
          </label>

          <input
            id="quantity"
            type="number"
            min="1"
            step="1"
            {...register("quantity", {
              valueAsNumber: true,
            })}
            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          />

          {errors.quantity && (
            <p className="mt-1 text-xs text-red-600">
              {errors.quantity.message}
            </p>
          )}
        </div>

        {/* Order summary */}
        <div className="space-y-3 rounded-lg bg-gray-50 p-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Price per share</span>

            <span className="font-medium text-gray-900">
              {formatCurrency(quote.pricePaise)}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Quantity</span>

            <span className="font-medium text-gray-900">
              {Number.isFinite(quantity) ? quantity : 0}
            </span>
          </div>

          <div className="flex justify-between border-t border-gray-200 pt-3">
            <span className="font-semibold text-gray-900">
              Total Order Value
            </span>

            <span className="font-bold text-gray-900">
              {formatCurrency(orderValuePaise)}
            </span>
          </div>
        </div>

        {/* Wallet / holdings validation */}
        <div className="mt-4 flex justify-between text-sm">
          <span className="text-gray-500">
            {isBuy ? "Available Balance" : "Available Shares"}
          </span>

          <span className="font-medium text-gray-900">
            {isBuy
              ? formatCurrency(balancePaise)
              : (currentHolding?.quantity ?? 0)}
          </span>
        </div>

        {!canExecute && (
          <p className="mt-2 text-xs text-red-600">
            {isBuy
              ? "Insufficient wallet balance."
              : "Insufficient shares available to sell."}
          </p>
        )}

        {/* Execution feedback */}
        {feedback && (
          <div
            className={`mt-4 rounded-lg p-3 text-sm ${
              feedback.type === "success"
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {feedback.message}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting || !canExecute}
          className={`mt-5 w-full rounded-lg py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 ${
            isBuy
              ? "bg-green-600 hover:bg-green-700"
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          {isBuy ? "Place Buy Order" : "Place Sell Order"}
        </button>
      </form>
    </section>
  );
}
