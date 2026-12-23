# Trading App — Architecture Documentation

## 1. Overview

The Trading App follows a frontend-only architecture built using Next.js, React, TypeScript, and Zustand.

The application simulates a stock trading platform without requiring a backend server.

A mock market data engine generates price updates. Zustand manages application state, while Zustand Persist stores selected application data in browser localStorage.

The architecture separates:

- UI components
- Business logic
- State management
- Market data simulation
- Form validation
- Shared utilities and types

## 2. High-Level Architecture

```mermaid
flowchart TD
    A[Next.js Application] --> B[UI Components]
    A --> C[Hooks]
    A --> D[Zustand Stores]

    B --> C
    C --> D

    E[Mock Market Feed] --> F[Price Generator]
    F --> G[Pending Price Ticks]
    G --> H[Batch Flush]
    H --> D

    H --> I[Alert Evaluation]
    I --> D

    D --> J[Market Store]
    D --> K[Watchlist Store]
    D --> L[Portfolio Store]
    D --> M[Alert Store]

    K --> N[localStorage]
    L --> N
    M --> N
```

## 3. Application Structure

### `src/app`

Contains Next.js App Router pages.

- `/` — Market dashboard
- `/watchlist` — Watchlist management
- `/holdings` — Portfolio holdings
- `/alerts` — Price alert management

`layout.tsx` provides the shared application layout and initializes the market feed provider.

### `src/components`

Contains reusable UI components organized by feature.

- `dashboard/` — Market dashboard and stock table
- `watchlist/` — Watchlist interface
- `orders/` — Buy/sell order ticket
- `holdings/` — Portfolio summary and holdings table
- `alerts/` — Alert creation, listing, and notifications
- `layout/` — Application header and navigation
- `providers/` — Application-level providers

### `src/stores`

Contains Zustand stores responsible for global state.

| Store           | Responsibility                       |
| --------------- | ------------------------------------ |
| Market Store    | Stock prices and market tick updates |
| Watchlist Store | Watchlists and stock membership      |
| Portfolio Store | Wallet, holdings, and orders         |
| Alert Store     | Active and triggered price alerts    |

### `src/hooks`

Contains reusable React hooks that connect UI components to application state.

Examples:

- `useStockPrice` — Subscribe to an individual stock quote.
- `useMarketFeed` — Start and stop the mock market feed.
- `useMarketStats` — Read market feed statistics.
- `useHoldingMetrics` — Calculate metrics for an individual holding.
- `usePortfolioSummary` — Calculate aggregate portfolio performance.

### `src/api`

Contains the mock market data engine.

`mockMarketFeed.ts` generates simulated price updates and sends them to the market store.

### `src/lib`

Contains reusable business logic and utility functions.

Examples:

- Currency and number formatters.
- Portfolio and holding calculations.
- Validation schemas.

### `src/types`

Contains shared TypeScript interfaces and types.

### `src/constants`

Contains stock definitions and market configuration.

## 4. State Management

Zustand is used for global application state.

The application uses separate stores to keep unrelated state isolated.

### Market Store

Responsible for:

- Maintaining the latest quote for each stock.
- Updating prices.
- Calculating price changes.
- Maintaining tick counts.
- Applying batched market updates.

Stock prices are represented in integer paise.

Example:

```ts
{
  symbol: "RELIANCE",
  pricePaise: 139885,
  previousClosePaise: 139885,
  changePaise: 0,
  changePercent: 0,
  direction: "UNCHANGED",
  updatedAt: Date.now()
}
```

### Watchlist Store

Responsible for:

- Creating watchlists.
- Renaming watchlists.
- Deleting watchlists.
- Adding and removing stocks.
- Maintaining the active watchlist.

The store persists data using Zustand Persist.

### Portfolio Store

Responsible for:

- Wallet balance.
- Holdings.
- Order history.
- Buy order execution.
- Sell order execution.
- Average purchase price calculations.

Buy orders reduce the wallet balance and update holdings.

Sell orders increase the wallet balance and reduce holdings.

### Alert Store

Responsible for:

- Creating alerts.
- Deleting alerts.
- Evaluating price movements.
- Updating alert status.
- Maintaining triggered timestamps.

Triggered alerts remain persisted so they do not trigger again after a browser refresh.

## 5. Mock Market Data Flow

The application uses a simulated market data engine instead of a real market API.

The flow is:

1. The `MarketFeedProvider` initializes the market feed.
2. The mock feed selects a random stock.
3. A new price is generated using randomized movement and mean reversion.
4. The alert store evaluates the price movement.
5. The generated price tick is added to a pending queue.
6. Pending ticks are flushed in batches.
7. The market store updates the affected stock quotes.
8. React components subscribed to affected stock data receive updates.

The market feed uses separate generation and flush intervals.

This reduces the number of global state updates while preserving price movement evaluation for alerts.

## 6. React Rendering Optimization

The application uses Zustand selectors and React memoization to minimize unnecessary rendering.

### Individual Stock Subscriptions

Stock rows subscribe only to their own stock quote.

```ts
const quote = useMarketStore((state) => state.prices[symbol]);
```

A price update for one stock should not cause every stock row to rerender.

### Memoized Components

Frequently rendered components such as stock rows and holding rows use `React.memo` where appropriate.

### Derived Calculations

`useMemo` is used for derived calculations such as:

- Holding metrics.
- Portfolio summary.
- Sorted holdings.

### Batched Updates

The market engine batches generated ticks before updating Zustand.

This reduces update frequency and unnecessary component rendering.

## 7. Buy and Sell Order Flow

### Buy Order

1. User selects a stock.
2. User opens the order ticket.
3. User selects BUY.
4. User enters quantity.
5. React Hook Form and Zod validate the input.
6. The application reads the current stock price.
7. The portfolio store validates available balance.
8. The order is executed.
9. Wallet balance and holdings are updated.
10. The order is added to order history.

### Sell Order

1. User selects a stock.
2. User selects SELL.
3. User enters quantity.
4. Form validation runs.
5. The portfolio store checks available holdings.
6. The order is executed.
7. Wallet balance increases.
8. Holdings quantity decreases.
9. Fully sold holdings are removed.
10. The order is added to order history.

## 8. Holdings Calculation

For each holding:

**Invested Value**

```text
Quantity × Average Purchase Price
```

**Current Value**

```text
Quantity × Current Market Price
```

**Profit / Loss**

```text
Current Value - Invested Value
```

**P&L Percentage**

```text
(P&L / Invested Value) × 100
```

The portfolio summary aggregates these values across all holdings.

All calculations use paise internally and convert to rupees only for display.

## 9. Price Alert Evaluation

Alerts are evaluated against generated market price ticks.

An alert contains:

- Stock symbol
- Target price
- Direction: ABOVE or BELOW
- Status: ACTIVE or TRIGGERED
- Creation timestamp
- Trigger timestamp

### ABOVE Alert

An alert triggers when:

```text
Previous Price < Target Price
AND
Current Price >= Target Price
```

### BELOW Alert

An alert triggers when:

```text
Previous Price > Target Price
AND
Current Price <= Target Price
```

The alert status changes from ACTIVE to TRIGGERED.

Because the status is persisted, the same alert will not trigger again after reloading the application.

The toast notification system tracks newly triggered alerts separately from alerts that were already triggered before the page loaded.

## 10. Data Persistence

Zustand Persist uses browser localStorage.

Persisted stores:

| Store     | Storage Key              |
| --------- | ------------------------ |
| Watchlist | `trading-app-watchlists` |
| Portfolio | `trading-app-portfolio`  |
| Alerts    | `trading-app-alerts`     |

The market store is not persisted because prices are regenerated when the application starts.

## 11. Form Validation

React Hook Form manages form state.

Zod provides schema-based validation.

Validation is used for:

- Buy/sell order quantities.
- Price alert creation.
- Required fields.
- Positive numeric values.

The form validation layer prevents invalid input from reaching the business logic.

## 12. Important Design Decisions

### Frontend-only architecture

No backend is required for this demonstration. Application behavior is simulated in the browser.

### Separate Zustand stores

Separating market, watchlist, portfolio, and alert state improves maintainability and reduces unrelated state dependencies.

### Integer paise representation

Currency calculations use integer paise to avoid common floating-point precision problems.

### Batched market updates

Price generation and state updates are separated to reduce unnecessary rendering.

### Selector-based subscriptions

Components subscribe only to the state they need.

### Local persistence

Zustand Persist maintains user data across browser refreshes without requiring a database.

## 13. Current Limitations

- Market prices are simulated.
- Data is stored in browser localStorage.
- There is no backend authentication.
- There is no real brokerage integration.
- Data is not synchronized between different browsers or devices.
- Orders are simulated and are not sent to an exchange.
- Browser storage can be cleared by the user.

## 14. Future Architecture Improvements

A production version could introduce:

- Backend API using Node.js or NestJS.
- WebSocket-based market data integration.
- Authentication and authorization.
- Database-backed portfolios and orders.
- Real-time order execution integration.
- Centralized logging and monitoring.
- Automated unit and integration tests.
