import type { StockSymbol } from "./stock.types";

export type OrderSide = "BUY" | "SELL";

export type OrderStatus = "EXECUTED";

export interface Order {
  id: string;
  symbol: StockSymbol;
  side: OrderSide;
  quantity: number;
  pricePaise: number;
  totalPaise: number;
  status: OrderStatus;
  createdAt: number;
}
