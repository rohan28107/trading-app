import { STOCKS } from "@/constants/stocks";
import { MARKET_CONFIG } from "@/constants/config";

import { useMarketStore } from "@/stores/market.store";
import { useAlertStore } from "@/stores/alert.store";

import type { StockSymbol } from "@/types/stock.types";

let intervalId: ReturnType<typeof setInterval> | null = null;

function generateNextPrice(
  currentPrice: number,
  previousClose: number,
): number {
  const randomMovement =
    (Math.random() - 0.5) * MARKET_CONFIG.MAX_MOVEMENT_PERCENT;

  const meanReversion =
    ((previousClose - currentPrice) / currentPrice) *
    MARKET_CONFIG.MEAN_REVERSION_FACTOR;

  const movementPercent = randomMovement + meanReversion;

  const movementPaise = Math.round(currentPrice * movementPercent);

  return Math.max(1, currentPrice + movementPaise);
}

function generatePriceTick() {
  const randomIndex = Math.floor(Math.random() * STOCKS.length);

  const stock = STOCKS[randomIndex];

  const currentQuote = useMarketStore.getState().prices[stock.symbol];

  const previousPricePaise = currentQuote.pricePaise;

  const nextPricePaise = generateNextPrice(
    previousPricePaise,
    currentQuote.previousClosePaise,
  );

  useMarketStore.getState().applyTick(stock.symbol, nextPricePaise);

  useAlertStore
    .getState()
    .evaluatePriceTick(stock.symbol, previousPricePaise, nextPricePaise);
}

export function startMockMarketFeed(): void {
  // Prevent multiple intervals.
  if (intervalId !== null) return;

  intervalId = setInterval(generatePriceTick, MARKET_CONFIG.TICK_INTERVAL_MS);
}

export function stopMockMarketFeed(): void {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}
