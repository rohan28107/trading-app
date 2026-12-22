export const formatCurrency = (paise: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(paise / 100);
};

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat("en-IN").format(value);
};

export const formatPercentage = (value: number): string => {
  const sign = value > 0 ? "+" : "";

  return `${sign}${value.toFixed(2)}%`;
};
