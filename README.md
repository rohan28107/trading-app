# Trading App

A frontend-only stock trading application built with Next.js, React, and TypeScript. It simulates a live stock market, allowing users to track stock prices, manage watchlists, execute buy/sell orders, monitor portfolio performance, and create price alerts.

## Features

### Market Dashboard

- View 10 supported stocks.
- Monitor simulated live stock prices.
- Track price movements and percentage changes.
- Search stocks.
- View market feed status.

### Watchlists

- Create multiple watchlists.
- Add and remove stocks.
- Rename and delete watchlists.
- Search stocks within a watchlist.
- Persist watchlists across browser refreshes.

### Live Market Data

- Browser-based mock market data engine.
- Simulated price movements.
- Configurable tick frequency.
- Batched price updates to reduce unnecessary React renders.
- Individual stock subscriptions using Zustand selectors.

### Buy and Sell

- Execute simulated buy and sell orders.
- Validate order quantities.
- Check available wallet balance before buying.
- Validate available holdings before selling.
- Calculate weighted average purchase price.
- Maintain order history.

### Portfolio Holdings

- View all owned stocks.
- Track quantity, average cost, and live market price.
- Calculate current investment value and P&L.
- Sort holdings by symbol, current value, and P&L.
- View aggregate portfolio performance.
- Persist portfolio data across browser refreshes.

### Price Alerts

- Create alerts for supported stocks.
- Set target prices above or below the current price.
- Automatically evaluate alerts against market price updates.
- Display notifications when targets are crossed.
- Separate active and triggered alerts.
- Delete existing alerts.
- Persist alert status across browser refreshes.

## Tech Stack

| Technology      | Purpose                     |
| --------------- | --------------------------- |
| Next.js         | React framework and routing |
| React           | UI development              |
| TypeScript      | Static typing               |
| Tailwind CSS    | Styling                     |
| Zustand         | Global state management     |
| Zustand Persist | Browser state persistence   |
| React Hook Form | Form management             |
| Zod             | Form validation             |
| Lucide React    | Icons                       |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd trading-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:3000

### Production Build

Create a production build:

```bash
npm run build
```

Run the production application:

```bash
npm run start
```

## Project Structure

```text
src/
├── api/
│   └── mockMarketFeed.ts
├── app/
│   ├── holdings/
│   ├── watchlist/
│   ├── alerts/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── alerts/
│   ├── dashboard/
│   ├── holdings/
│   ├── layout/
│   ├── orders/
│   ├── providers/
│   └── watchlist/
├── constants/
├── hooks/
├── lib/
├── stores/
├── test/
└── types/
```

## Market Data Simulation

This application does not connect to a real stock exchange or brokerage API.

Stock prices are generated locally in the browser using a mock market feed. Price changes are simulated using randomized movements and a mean-reversion factor.

The market feed generates price ticks and batches updates before applying them to the global market store.

All prices are represented internally as integer paise to avoid floating-point currency calculation issues.

## Data Persistence

The application uses browser localStorage through Zustand Persist.

Persisted information includes:

- Watchlists
- Wallet balance
- Portfolio holdings
- Order history
- Price alerts

Market prices are simulated again when the application starts.

## Important Notes

- This is a frontend demonstration project.
- No real money or brokerage transactions are involved.
- Market prices are simulated and are not actual exchange prices.
- Portfolio and wallet information are stored locally in the browser.
- Clearing browser storage resets persisted application data.

## Future Improvements

- Integrate a real-time market data API.
- Add backend authentication and authorization.
- Store portfolio and order information in a database.
- Add a real brokerage integration.
- Introduce automated tests.
- Add historical price charts and analytics.

## License

This project is intended for learning and demonstration purposes.
