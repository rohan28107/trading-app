export const MARKET_CONFIG = {
  TICKS_PER_SECOND: 50,

  get TICK_INTERVAL_MS() {
    return 1000 / this.TICKS_PER_SECOND;
  },

  // Maximum random movement per tick: approximately 0.004%
  MAX_MOVEMENT_PERCENT: 0.00004,

  // Small pull towards previous closing price
  MEAN_REVERSION_FACTOR: 0.00002,
} as const;
