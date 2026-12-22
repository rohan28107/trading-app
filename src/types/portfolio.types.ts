import { Order } from "./order.types";
import type { StockSymbol } from "./stock.types";

export interface Holding {
  symbol: StockSymbol;
  quantity: number;
  averagePricePaise: number;
}

export interface PortfolioStore {
  balancePaise: number;
  holdings: Holding[];
  orders: Order[];

  executeOrder: (
    symbol: StockSymbol,
    side: "BUY" | "SELL",
    quantity: number,
    pricePaise: number,
  ) => { success: boolean; message: string };
}
