import type { Holding } from "@/types/portfolio.types";

export interface HoldingWithMetrics extends Holding {
  investedPaise: number;
  currentPricePaise: number;
  currentValuePaise: number;
  pnlPaise: number;
  pnlPercent: number;
}

export interface PortfolioSummary {
  totalInvestedPaise: number;
  currentValuePaise: number;
  totalPnlPaise: number;
  totalPnlPercent: number;
}

export function calculateHoldingMetrics(
  holding: Holding,
  currentPricePaise: number,
): HoldingWithMetrics {
  const investedPaise = holding.quantity * holding.averagePricePaise;

  const currentValuePaise = holding.quantity * currentPricePaise;

  const pnlPaise = currentValuePaise - investedPaise;

  const pnlPercent = investedPaise > 0 ? (pnlPaise / investedPaise) * 100 : 0;

  return {
    ...holding,
    investedPaise,
    currentPricePaise,
    currentValuePaise,
    pnlPaise,
    pnlPercent,
  };
}

export function calculatePortfolioSummary(
  holdings: HoldingWithMetrics[],
): PortfolioSummary {
  const totalInvestedPaise = holdings.reduce(
    (total, holding) => total + holding.investedPaise,
    0,
  );

  const currentValuePaise = holdings.reduce(
    (total, holding) => total + holding.currentValuePaise,
    0,
  );

  const totalPnlPaise = currentValuePaise - totalInvestedPaise;

  const totalPnlPercent =
    totalInvestedPaise > 0 ? (totalPnlPaise / totalInvestedPaise) * 100 : 0;

  return {
    totalInvestedPaise,
    currentValuePaise,
    totalPnlPaise,
    totalPnlPercent,
  };
}
