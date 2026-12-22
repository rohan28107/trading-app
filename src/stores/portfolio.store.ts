import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { StockSymbol } from "@/types/stock.types";
import type { Order } from "@/types/order.types";
import type { Holding, PortfolioStore } from "@/types/portfolio.types";

const INITIAL_BALANCE_PAISE = 100000000; // ₹10,00,000

export const usePortfolioStore = create<PortfolioStore>()(
  persist(
    (set, get) => ({
      balancePaise: INITIAL_BALANCE_PAISE,
      holdings: [],
      orders: [],

      executeOrder: (symbol, side, quantity, pricePaise) => {
        const state = get();

        // Basic input validation
        if (
          !Number.isSafeInteger(quantity) ||
          quantity <= 0 ||
          !Number.isSafeInteger(pricePaise) ||
          pricePaise <= 0
        ) {
          return {
            success: false,
            message: "Invalid order details.",
          };
        }

        const totalPaise = quantity * pricePaise;

        if (!Number.isSafeInteger(totalPaise)) {
          return {
            success: false,
            message: "Order value is too large.",
          };
        }

        const existingHolding = state.holdings.find(
          (holding) => holding.symbol === symbol,
        );

        let updatedBalance = state.balancePaise;
        let updatedHoldings: Holding[];

        if (side === "BUY") {
          if (totalPaise > state.balancePaise) {
            return {
              success: false,
              message: "Insufficient wallet balance.",
            };
          }

          updatedBalance -= totalPaise;

          if (existingHolding) {
            const newQuantity = existingHolding.quantity + quantity;

            const newAveragePrice = Math.round(
              (existingHolding.quantity * existingHolding.averagePricePaise +
                quantity * pricePaise) /
                newQuantity,
            );

            updatedHoldings = state.holdings.map((holding) =>
              holding.symbol === symbol
                ? {
                    ...holding,
                    quantity: newQuantity,
                    averagePricePaise: newAveragePrice,
                  }
                : holding,
            );
          } else {
            updatedHoldings = [
              ...state.holdings,
              {
                symbol,
                quantity,
                averagePricePaise: pricePaise,
              },
            ];
          }
        } else {
          if (!existingHolding || existingHolding.quantity < quantity) {
            return {
              success: false,
              message: "Insufficient stock quantity to sell.",
            };
          }

          updatedBalance += totalPaise;

          updatedHoldings = state.holdings
            .map((holding) =>
              holding.symbol === symbol
                ? {
                    ...holding,
                    quantity: holding.quantity - quantity,
                  }
                : holding,
            )
            .filter((holding) => holding.quantity > 0);
        }

        const order: Order = {
          id: crypto.randomUUID(),
          symbol,
          side,
          quantity,
          pricePaise,
          totalPaise,
          status: "EXECUTED",
          createdAt: Date.now(),
        };

        set({
          balancePaise: updatedBalance,
          holdings: updatedHoldings,
          orders: [order, ...state.orders],
        });

        return {
          success: true,
          message: `${side} order executed successfully.`,
        };
      },
    }),
    {
      name: "trading-app-portfolio",
    },
  ),
);
