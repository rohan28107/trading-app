import type { Metadata } from "next";

import "./globals.css";

import { MarketFeedProvider } from "@/components/providers/MarketFeedProvider";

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
        <MarketFeedProvider>{children}</MarketFeedProvider>
      </body>
    </html>
  );
}
