import { STOCKS } from "@/constants/stocks";
import { MARKET_CONFIG } from "@/constants/config";

import { useMarketStore } from "@/stores/market.store";
import { useAlertStore } from "@/stores/alert.store";

import type { PriceTick, StockSymbol } from "@/types/stock.types";

let generationInterval: ReturnType<typeof setInterval> | null = null;
let flushInterval: ReturnType<typeof setInterval> | null = null;

let pendingTicks: PriceTick[] = [];

let latestPrices: Record<StockSymbol, number> | null = null;

function generateNextPrice(currentPrice: number): number {
  const randomMovement =
    (Math.random() * 2 - 1) * MARKET_CONFIG.MAX_MOVEMENT_PERCENT;

  const meanReversion =
    (Math.random() * 2 - 1) * MARKET_CONFIG.MEAN_REVERSION_FACTOR;

  const nextPrice = Math.round(
    currentPrice * (1 + randomMovement + meanReversion),
  );

  return Math.max(1, nextPrice);
}

function generatePriceTick() {
  if (!latestPrices) return;

  const stock = STOCKS[Math.floor(Math.random() * STOCKS.length)];

  const previousPricePaise = latestPrices[stock.symbol];

  const nextPricePaise = generateNextPrice(previousPricePaise);

  latestPrices[stock.symbol] = nextPricePaise;

  // Evaluate every tick to avoid missing alert crossings.
  useAlertStore
    .getState()
    .evaluatePriceTick(stock.symbol, previousPricePaise, nextPricePaise);

  // Queue the tick instead of immediately updating Zustand.
  pendingTicks.push({
    symbol: stock.symbol,
    pricePaise: nextPricePaise,
    updatedAt: Date.now(),
  });
}

function flushPriceUpdates() {
  if (pendingTicks.length === 0) return;

  const ticksToApply = pendingTicks;
  pendingTicks = [];

  useMarketStore.getState().applyTicks(ticksToApply);
}

export function startMockMarketFeed() {
  if (generationInterval || flushInterval) return;

  const initialPrices = useMarketStore.getState().prices;

  latestPrices = Object.fromEntries(
    STOCKS.map((stock) => [
      stock.symbol,
      initialPrices[stock.symbol].pricePaise,
    ]),
  ) as Record<StockSymbol, number>;

  generationInterval = setInterval(
    generatePriceTick,
    MARKET_CONFIG.TICK_INTERVAL_MS,
  );

  // Flush queued ticks every 250 milliseconds.
  flushInterval = setInterval(flushPriceUpdates, 250);
}

export function stopMockMarketFeed() {
  if (generationInterval) {
    clearInterval(generationInterval);
    generationInterval = null;
  }

  if (flushInterval) {
    clearInterval(flushInterval);
    flushInterval = null;
  }

  // Apply any remaining ticks before stopping.
  flushPriceUpdates();

  pendingTicks = [];
  latestPrices = null;
}
