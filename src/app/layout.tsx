import type { Metadata } from "next";

import "./globals.css";

import { MarketFeedProvider } from "@/components/market/providers/MarketFeedProvider";

import AlertToastContainer from "@/components/alerts/AlertToastContainer";

export const metadata: Metadata = {
  title: "Trading Desk",
  description: "Real-time stock trading simulator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MarketFeedProvider>
          {children}
          <AlertToastContainer />
        </MarketFeedProvider>
      </body>
    </html>
  );
}
