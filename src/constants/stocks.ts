export const STOCKS = [
  {
    symbol: "RELIANCE",
    name: "Reliance Industries",
    initialPrice: 139885,
  },
  {
    symbol: "TCS",
    name: "Tata Consultancy Services",
    initialPrice: 319555,
  },
  {
    symbol: "INFY",
    name: "Infosys",
    initialPrice: 155015,
  },
  {
    symbol: "HDFCBANK",
    name: "HDFC Bank",
    initialPrice: 165215,
  },
  {
    symbol: "ICICIBANK",
    name: "ICICI Bank",
    initialPrice: 124720,
  },
  {
    symbol: "SBIN",
    name: "State Bank of India",
    initialPrice: 80255,
  },
  {
    symbol: "ITC",
    name: "ITC Limited",
    initialPrice: 42135,
  },
  {
    symbol: "LT",
    name: "Larsen & Toubro",
    initialPrice: 360790,
  },
  {
    symbol: "BHARTIARTL",
    name: "Bharti Airtel",
    initialPrice: 179790,
  },
  {
    symbol: "AXISBANK",
    name: "Axis Bank",
    initialPrice: 114825,
  },
] as const;

export const STOCK_SYMBOLS = STOCKS.map((stock) => stock.symbol);
