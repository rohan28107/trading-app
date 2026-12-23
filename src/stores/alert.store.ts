import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { AlertStore, PriceAlert } from "@/types/alert.types";

export const useAlertStore = create<AlertStore>()(
  persist(
    (set) => ({
      alerts: [],

      createAlert: (symbol, targetPricePaise, direction) => {
        if (!Number.isSafeInteger(targetPricePaise) || targetPricePaise <= 0) {
          return;
        }

        const newAlert: PriceAlert = {
          id: crypto.randomUUID(),
          symbol,
          targetPricePaise,
          direction,
          status: "ACTIVE",
          createdAt: Date.now(),
          triggeredAt: null,
        };

        set((state) => ({
          alerts: [...state.alerts, newAlert],
        }));
      },

      deleteAlert: (id) => {
        set((state) => ({
          alerts: state.alerts.filter((alert) => alert.id !== id),
        }));
      },

      evaluatePriceTick: (symbol, previousPricePaise, currentPricePaise) => {
        set((state) => ({
          alerts: state.alerts.map((alert) => {
            if (alert.symbol !== symbol || alert.status !== "ACTIVE") {
              return alert;
            }

            const crossedAbove =
              alert.direction === "ABOVE" &&
              previousPricePaise < alert.targetPricePaise &&
              currentPricePaise >= alert.targetPricePaise;

            const crossedBelow =
              alert.direction === "BELOW" &&
              previousPricePaise > alert.targetPricePaise &&
              currentPricePaise <= alert.targetPricePaise;

            if (!crossedAbove && !crossedBelow) {
              return alert;
            }

            return {
              ...alert,
              status: "TRIGGERED",
              triggeredAt: Date.now(),
            };
          }),
        }));
      },
    }),
    {
      name: "trading-app-alerts",
    },
  ),
);
