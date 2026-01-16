import { useState, useMemo, useEffect, useRef } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ChevronDown, TrendingUp, TrendingDown } from "lucide-react";
import { PositionItem } from "@/components/trade/types";
import Positions from "@/components/trade/Positions";
import OpenOrders, { OpenOrderItem } from "@/components/trade/OpenOrders";
import TradeHistory, {
  TradeHistoryItem,
} from "@/components/trade/TradeHistory";
import FundingHistory, {
  FundingHistoryItem,
} from "@/components/trade/FundingHistory";
import OrderHistory, {
  OrderHistoryItem,
} from "@/components/trade/OrderHistory";
import Market from "@/components/trade/Market";
import Limit from "@/components/trade/Limit";
import TradingChart from "@/components/trade/TradingChart";
import { assetPriceAtom } from "@/state";
import { useAtomValue } from "jotai";

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";

const Trade = () => {
  const [activeOrdersTab, setActiveOrdersTab] = useState("positions");
  const [activeOrderType, setActiveOrderType] = useState("market");
  const [isShort, setIsShort] = useState(false);
  const [filterType, setFilterType] = useState("All");
  const assetPrice = useAtomValue(assetPriceAtom);

  // Countdown states
  const [isOrderActive, setIsOrderActive] = useState(false);
  const [countdown, setCountdown] = useState(900000); // 15 minutes in milliseconds

  // Mock data for positions
  const positions: PositionItem[] = [
    {
      side: "Long",
      amount: 0.1,
      leverage: 3,
      positionValue: 430.22,
      symbol: "ETH",
      entryPrice: 3354.95,
      oracle: 4302.15,
      pnl: -88.3,
      pnlPercent: -44.2,
      liqPrice: 5076.53,
      marginUsed: 155.85,
      funding: -8.05,
    },
    {
      side: "Short",
      amount: 0.07,
      leverage: 5,
      positionValue: 301.15,
      symbol: "ETH",
      entryPrice: 3354.95,
      oracle: 4302.15,
      pnl: 6.85,
      pnlPercent: 12.3,
      liqPrice: 4988.1,
      marginUsed: 55.6,
      funding: 0.92,
    },
  ];

  // Mock data for open orders
  const openOrders: OpenOrderItem[] = [
    // Long (open)
    {
      time: "2026/1/8 22:35:09",
      type: "Limit (Trigger)",
      coin: "ETH",
      dir: "Long",
      size: "0.0953",
      val: "285.90 USDC",
      trig: "3,000.0",
      ro: "No",
      cond: "Trigger: Oracle ≤ 3,000",
      status: "Open",
    },
    {
      time: "2026/1/7 22:26:18",
      type: "Stop Market (Trigger)",
      coin: "ETH",
      dir: "Long",
      size: "0.0717",
      val: "215.10 USDC",
      trig: "3,900.0",
      ro: "No",
      cond: "Trigger: Oracle ≥ 3,900",
      status: "Open",
    },

    // Long (close / reduce-only)
    {
      time: "2026/1/7 21:49:29",
      type: "Take Profit (Trigger)",
      coin: "ETH",
      dir: "Close Long",
      size: "0.0500",
      val: "Market",
      trig: "4,100.0",
      ro: "Yes",
      cond: "Trigger: Oracle ≥ 4,100",
      status: "Open",
    },
    {
      time: "2026/1/7 21:49:31",
      type: "Stop Loss (Trigger)",
      coin: "ETH",
      dir: "Close Long",
      size: "0.0500",
      val: "Market",
      trig: "3,600.0",
      ro: "Yes",
      cond: "Trigger: Oracle ≤ 3,600",
      status: "Open",
    },

    // Short (open)
    {
      time: "2026/1/7 22:20:09",
      type: "Limit (Trigger)",
      coin: "ETH",
      dir: "Short",
      size: "0.0900",
      val: "285.90 USDC",
      trig: "4,250.0",
      ro: "No",
      cond: "Trigger: Oracle ≥ 4,250",
      status: "Open",
    },
    {
      time: "2026/1/7 22:16:53",
      type: "Stop Market (Trigger)",
      coin: "ETH",
      dir: "Short",
      size: "0.0600",
      val: "Market",
      trig: "3,900.0",
      ro: "No",
      cond: "Trigger: Oracle ≤ 3,900",
      status: "Open",
    },

    // Short (close / reduce-only)
    {
      time: "2026/1/7 22:43:31",
      type: "Take Profit (Trigger)",
      coin: "ETH",
      dir: "Close Short",
      size: "0.0717",
      val: "Market",
      trig: "2,900.0",
      ro: "Yes",
      cond: "Trigger: Oracle ≤ 2,900",
      status: "Open",
    },
    {
      time: "2026/1/7 22:43:33",
      type: "Stop Loss (Trigger)",
      coin: "ETH",
      dir: "Close Short",
      size: "0.0717",
      val: "Market",
      trig: "4,000.0",
      ro: "Yes",
      cond: "Trigger: Oracle ≥ 4,000",
      status: "Open",
    },
  ];

  // Mock data for trade history
  const tradeHistory: TradeHistoryItem[] = [
    {
      time: "2026/1/8 14:02:20",
      tx: "#",
      coin: "ETH",
      dir: "Open Long",
      price: "4,000.0",
      size: "0.1000 ETH",
      val: "400.00 USDC",
      fee: "0.06 USDC",
      pnl: "-0.06 USDC",
    },
    {
      time: "2026/1/8 14:10:18",
      tx: "#",
      coin: "ETH",
      dir: "Close Long",
      price: "4,083.8",
      size: "0.0430 ETH",
      val: "175.60 USDC",
      fee: "0.08 USDC",
      pnl: "-7.26 USDC",
    },
    {
      time: "2026/1/8 14:20:11",
      tx: "#",
      coin: "ETH",
      dir: "Open Short",
      price: "4,400.0",
      size: "0.0700 ETH",
      val: "308.00 USDC",
      fee: "0.05 USDC",
      pnl: "-0.05 USDC",
    },
    {
      time: "2026/1/8 15:02:31",
      tx: "#",
      coin: "ETH",
      dir: "Close Short",
      price: "4,302.1",
      size: "0.0700 ETH",
      val: "301.15 USDC",
      fee: "0.05 USDC",
      pnl: "+6.85 USDC",
    },
  ];

  // Mock data for funding history
  const fundingHistory: FundingHistoryItem[] = [
    {
      time: "2026/1/9 10:00:00",
      coin: "ETH",
      size: "0.1000 ETH",
      side: "Long",
      pay: "-$0.0039",
      rate: "0.0013%",
    },
    {
      time: "2026/1/9 09:00:00",
      coin: "ETH",
      size: "0.1000 ETH",
      side: "Long",
      pay: "-$0.0039",
      rate: "0.0013%",
    },
    {
      time: "2026/1/9 08:00:00",
      coin: "ETH",
      size: "0.0700 ETH",
      side: "Short",
      pay: "+$0.0011",
      rate: "0.0013%",
    },
  ];

  // Mock data for orders history
  const ordersHistory: OrderHistoryItem[] = [
    {
      time: "2026/1/8 22:35:09",
      tx: "#",
      type: "Limit (Trigger)",
      coin: "ETH",
      dir: "Long",
      size: "0.0953",
      filled: "—",
      val: "285.90 USDC",
      trig: "Trigger: Oracle ≤ 3,000",
      ro: "No",
      status: "Open",
    },
    {
      time: "2026/1/7 22:26:18",
      tx: "#",
      type: "Stop Market (Trigger)",
      coin: "ETH",
      dir: "Long",
      size: "0.0717",
      filled: "—",
      val: "Market",
      trig: "Trigger: Oracle ≥ 3,900",
      ro: "No",
      status: "Open",
    },
    {
      time: "2026/1/7 22:43:31",
      tx: "#",
      type: "Take Profit (Trigger)",
      coin: "ETH",
      dir: "Close Short",
      size: "0.0717",
      filled: "—",
      val: "Market",
      trig: "Trigger: Oracle ≤ 2,900",
      ro: "Yes",
      status: "Open",
    },
    {
      time: "2026/1/7 21:49:31",
      tx: "#",
      type: "Stop Loss (Trigger)",
      coin: "ETH",
      dir: "Close Long",
      size: "0.0500",
      filled: "—",
      val: "Market",
      trig: "Trigger: Oracle ≤ 3,600",
      ro: "Yes",
      status: "Open",
    },
  ];

  const handleOrderToggle = () => {
    if (isOrderActive) {
      // Close order - stop and reset countdown
      setIsOrderActive(false);
      setCountdown(900000); // Reset to 15 minutes
    } else {
      // Place order - start countdown
      setCountdown(900000); // Reset to 15 minutes
      setIsOrderActive(true);
    }
  };

  // Countdown timer effect - only runs when order is active
  useEffect(() => {
    if (!isOrderActive || countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 10) {
          return 0;
        }
        return prev - 10;
      });
    }, 10);

    return () => clearInterval(timer);
  }, [isOrderActive, countdown]);

  // Format countdown as MM:SS:MS
  const formatCountdown = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}:${ms.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-[95%] mx-auto px-3 py-2 w-full">
        <h1 className="text-xl font-bold mb-2 tracking-tight">TRADE</h1>

        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_320px] gap-3">
          {/* Left Column - Chart */}
          <div className="flex flex-col lg:block space-y-3 min-w-0 order-2 lg:order-1">
            {/* Trading Chart */}
            <TradingChart />

            {/* Positions Section */}
            <div className="bg-card border border-border-prominent rounded p-2 h-[300px] md:h-[320px] flex flex-col order-3 lg:order-2">
              <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center gap-2 mb-3">
                {["positions", "open-orders"].includes(activeOrdersTab) && (
                  <Menubar className="border-0 bg-transparent p-0 h-auto">
                    <MenubarMenu>
                      <MenubarTrigger className="text-[10px] bg-primary text-primary-foreground hover:opacity-90 transition-colors flex items-center gap-1 whitespace-nowrap font-medium border border-border px-3 py-1.5 rounded h-auto data-[state=open]:bg-primary">
                        {filterType}
                        <ChevronDown className="w-3 h-3" />
                      </MenubarTrigger>
                      <MenubarContent className="bg-card border-border z-50">
                        {["All", "Active", "Long", "Short"].map((type) => (
                          <MenubarItem asChild>
                            <button
                              onClick={() => setFilterType(type)}
                              className="w-full text-left text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer"
                            >
                              {type}
                            </button>
                          </MenubarItem>
                        ))}
                      </MenubarContent>
                    </MenubarMenu>
                  </Menubar>
                )}
                {["open-orders"].includes(activeOrdersTab) && (
                  <button
                    onClick={() => {}}
                    className="text-left text-[10px] text-muted-foreground bg-background hover:text-foreground font-medium cursor-pointer border border-border rounded px-2 py-1.5"
                  >
                    Cancel All
                  </button>
                )}
              </div>

              <div className="overflow-x-auto -mx-2 md:mx-0 mb-2">
                <div className="inline-flex md:grid md:grid-cols-5 min-w-full bg-primary rounded px-0.5 md:px-0">
                  {[
                    "positions",
                    "open-orders",
                    "trade-history",
                    "funding-history",
                    "order-history",
                  ].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => {
                        setFilterType("All");
                        setActiveOrdersTab(tab);
                      }}
                      className={`flex-shrink-0 py-1.5 px-2 text-[10px] transition-all whitespace-nowrap touch-manipulation ${
                        activeOrdersTab === tab
                          ? "bg-background text-foreground font-medium"
                          : "text-muted-foreground"
                      }`}
                    >
                      {tab
                        .split("-")
                        .map(
                          (word) => word.charAt(0).toUpperCase() + word.slice(1)
                        )
                        .join(" ")}
                      {tab === "positions" && <span>({positions.length})</span>}
                      {tab === "open-orders" && (
                        <span>({openOrders.length})</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-auto">
                <div className="overflow-x-auto">
                  {activeOrdersTab === "positions" && (
                    <Positions positions={positions} />
                  )}
                  {activeOrdersTab === "open-orders" && (
                    <OpenOrders openOrders={openOrders} />
                  )}
                  {activeOrdersTab === "trade-history" && (
                    <TradeHistory tradeHistory={tradeHistory} />
                  )}
                  {activeOrdersTab === "funding-history" && (
                    <FundingHistory fundingHistory={fundingHistory} />
                  )}
                  {activeOrdersTab === "order-history" && (
                    <OrderHistory orderHistory={ordersHistory} />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Trading Panel */}
          <div className="bg-card border border-border-prominent rounded p-2 lg:sticky lg:top-[80px] space-y-1.5 h-fit order-1 lg:order-2 relative">
            {/* Order Type Tabs */}
            <div className="grid grid-cols-2 gap-0 border-b border-border">
              {["market", "limit"].map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveOrderType(type)}
                  className={`py-2 text-[11px] font-semibold transition-all border-b-2 ${
                    activeOrderType === type
                      ? "text-green-500 border-green-500"
                      : "text-muted-foreground border-transparent hover:text-foreground"
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>

            {/* Buy/Sell Toggle */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setIsShort(false)}
                className={`py-1 rounded text-[11px] font-semibold transition-all ${
                  !isShort
                    ? "bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 shadow-md transition-colors"
                    : "bg-primary/50 text-muted-foreground/50 border border-border/50 hover:bg-primary/70 hover:text-foreground hover:border-border"
                }`}
              >
                Buy / Long <TrendingUp className="inline-block w-3 h-3" />
                <p className="font-bold mt-1">
                  $
                  {assetPrice.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </button>
              <button
                onClick={() => setIsShort(true)}
                className={`py-1 rounded text-[11px] font-semibold transition-all ${
                  isShort
                    ? "bg-card text-white border border-red-500 hover:bg-red-500/10 shadow-md"
                    : "bg-primary/50 text-muted-foreground/50 border border-border/50 hover:bg-primary/70 hover:text-foreground hover:border-border"
                }`}
              >
                Sell / Short <TrendingDown className="inline-block w-3 h-3" />
                <p className="font-bold mt-1">
                  $
                  {assetPrice.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </button>
            </div>

            {/* Market Order Content */}
            {activeOrderType === "market" && (
              <Market
                isOrderActive={isOrderActive}
                isShort={isShort}
                handleOrderToggle={handleOrderToggle}
              />
            )}

            {/* Limit Order Content */}
            {activeOrderType === "limit" && (
              <Limit
                isOrderActive={isOrderActive}
                isShort={isShort}
                handleOrderToggle={handleOrderToggle}
              />
            )}

            {/* Liquidation Protection Countdown */}
            <div className="pt-1.5 border-t border-border">
              <h3 className="text-[11px] font-bold mb-3 tracking-tight">
                Liquidation Protection Countdown
              </h3>
              <div className="text-center py-3">
                <p className="text-sm font-medium text-white mb-2">
                  Your trade is protected from Liquidation for
                </p>
                <span className="text-3xl font-bold tabular-nums block mb-1 text-green-500">
                  {formatCountdown(countdown)}
                </span>
                <span className="text-sm font-medium text-white">Minutes</span>
                <p className="text-[9px] text-muted-foreground leading-relaxed mt-3 px-2">
                  Note: You have 15 minutes of liquidation protection free of
                  charge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Trade;
