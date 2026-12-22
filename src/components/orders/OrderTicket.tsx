"use client";

import { useState } from "react";

import { X, ArrowDownUp } from "lucide-react";

import { useStockPrice } from "@/hooks/useStockPrice";

import { formatCurrency } from "@/lib/formatters";

import type { StockSymbol } from "@/types/stock.types";

interface OrderTicketProps {
  symbol: StockSymbol;
  mobileOpen?: boolean;
  onClose?: () => void;
}

const BALANCE_PAISE = 100000000;

export function OrderTicket({
  symbol,
  mobileOpen = false,
  onClose,
}: OrderTicketProps) {
  const [orderType, setOrderType] = useState<"BUY" | "SELL">("BUY");
  const [quantity, setQuantity] = useState(1);

  const stock = useStockPrice(symbol);

  const orderValue = stock.pricePaise * quantity;

  const canBuy = orderValue <= BALANCE_PAISE;

  const isOpen = !mobileOpen || mobileOpen;

  return (
    <div
      className={`${
        mobileOpen
          ? "fixed inset-x-0 bottom-0 z-50 rounded-t-2xl border-t border-gray-200 bg-white p-5 shadow-2xl"
          : "rounded-xl border border-gray-200 bg-white p-5"
      }`}
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-gray-900">Place Order</h2>

          <p className="mt-1 text-xs text-gray-500">
            {symbol} · NSE · Delivery
          </p>
        </div>

        {mobileOpen && (
          <button
            onClick={onClose}
            aria-label="Close order ticket"
            className="rounded-lg p-2 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Buy / Sell tabs */}
      <div className="mb-5 grid grid-cols-2 gap-2 rounded-lg bg-gray-100 p-1">
        <button
          onClick={() => setOrderType("BUY")}
          className={`rounded-md py-2 text-sm font-semibold ${
            orderType === "BUY"
              ? "bg-white text-green-700 shadow-sm"
              : "text-gray-500"
          }`}
        >
          Buy
        </button>

        <button
          onClick={() => setOrderType("SELL")}
          className={`rounded-md py-2 text-sm font-semibold ${
            orderType === "SELL"
              ? "bg-white text-red-700 shadow-sm"
              : "text-gray-500"
          }`}
        >
          Sell
        </button>
      </div>

      {/* Current price */}
      <div className="mb-5 flex items-center justify-between rounded-lg bg-gray-50 p-3">
        <div>
          <p className="text-xs text-gray-500">Market Price</p>

          <p className="mt-1 text-lg font-bold text-gray-900">
            {formatCurrency(stock.pricePaise)}
          </p>
        </div>

        <div className="text-xs text-green-700">
          <ArrowDownUp size={17} />
          Live Price
        </div>
      </div>

      {/* Quantity */}
      <div className="mb-5">
        <label
          htmlFor="order-quantity"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Quantity
        </label>

        <input
          id="order-quantity"
          type="number"
          min={1}
          step={1}
          value={quantity}
          onChange={(e) =>
            setQuantity(Math.max(1, Math.floor(Number(e.target.value) || 1)))
          }
          className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-gray-500"
        />
      </div>

      {/* Order summary */}
      <div className="mb-5 space-y-3 border-t border-gray-100 pt-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Quantity</span>

          <span className="font-medium">{quantity}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Estimated Value</span>

          <span className="font-semibold">{formatCurrency(orderValue)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Available Balance</span>

          <span className="font-medium">{formatCurrency(BALANCE_PAISE)}</span>
        </div>
      </div>

      <button
        disabled={orderType === "BUY" && !canBuy}
        className={`w-full rounded-lg py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-300 ${
          orderType === "BUY"
            ? "bg-green-700 hover:bg-green-800"
            : "bg-red-700 hover:bg-red-800"
        }`}
      >
        {orderType === "BUY" ? "Buy" : "Sell"} {symbol}
      </button>

      <p className="mt-3 text-center text-[11px] text-gray-400">
        Simulated trading · No real transactions
      </p>
    </div>
  );
}
