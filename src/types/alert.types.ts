import type { StockSymbol } from "./stock.types";

export type AlertDirection = "ABOVE" | "BELOW";

export type AlertStatus = "ACTIVE" | "TRIGGERED";

export interface PriceAlert {
  id: string;
  symbol: StockSymbol;
  targetPricePaise: number;
  direction: AlertDirection;
  status: AlertStatus;
  createdAt: number;
  triggeredAt: number | null;
}

export interface AlertStore {
  alerts: PriceAlert[];

  createAlert: (
    symbol: StockSymbol,
    targetPricePaise: number,
    direction: AlertDirection,
  ) => void;

  deleteAlert: (id: string) => void;

  evaluatePriceTick: (
    symbol: StockSymbol,
    previousPricePaise: number,
    currentPricePaise: number,
  ) => void;
}
