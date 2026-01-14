import { useState, useMemo, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import FX_Header from "@/components/layout/FX_Header";
import Footer from "@/components/layout/Footer";
import { ChevronDown, ArrowUpDown, Settings, Info } from "lucide-react";
import ethIcon from "@/assets/ic_eth.svg";
import btcIcon from "@/assets/ic_btc.svg";
import usdcIcon from "@/assets/ic_usdc.svg";
import usdtIcon from "@/assets/ic_usdt.svg";
import fxusdIcon from "@/assets/ic_fxusd.webp";
import stethIcon from "@/assets/ic_steth.svg";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import OpenPositionDialog from "@/components/OpenPositionDialog";
import ClosePositionDialog from "@/components/ClosePositionDialog";

type SortDirection = 'asc' | 'desc' | null;

interface Position {
  asset: string;
  side: "long" | "short";
  amountValue: number;
  symbol: string;
  entryPrice: number;
  unpnl: number;
  unpnlPercent: number;
  liqPrice: number;
}

interface OpenOrder {
  asset: string;
  type: string;
  side: "long" | "short";
  price: number;
  positionSize: string;
  payableAmount: string;
  triggerCondition: string;
  status: "filled" | "canceled";
  expiration: string;
  creation: string;
}

interface OrderHistory {
  asset: string;
  type: string;
  side: "long" | "short";
  avgPrice: number;
  positionSize: string;
  payableAmount: string;
  triggerCondition: string;
  status: "filled" | "canceled";
  expiration: string;
  creation: string;
}

interface Transaction {
  dateTime: string;
  type: string;
  asset: string;
  amount: string;
  fee: string;
  status: string;
}

const FX_Trade = () => {
  const assetDropdownRef = useRef<HTMLDivElement>(null);
  const [activeOrdersTab, setActiveOrdersTab] = useState("positions");
  const [activeOrderType, setActiveOrderType] = useState("market");
  const [isBuy, setIsBuy] = useState(true);
  const [isOpen, setIsOpen] = useState(true);
  const [assetDropdownOpen, setAssetDropdownOpen] = useState(false);
  const [leverage, setLeverage] = useState(3);
  const [selectedAsset, setSelectedAsset] = useState({
    symbol: "BTC",
    name: "Bitcoin",
    price: "113,755.8"
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [slippageTolerance, setSlippageTolerance] = useState("auto");
  const [routeSelection, setRouteSelection] = useState(false);
  
  // Limit order states
  const [limitPositionToken, setLimitPositionToken] = useState("ETH");
  const [limitPositionDropdownOpen, setLimitPositionDropdownOpen] = useState(false);
  const [limitSliderValue, setLimitSliderValue] = useState(75);
  const [limitExpiration, setLimitExpiration] = useState("1 Day");
  const [tpSlMode, setTpSlMode] = useState<"TP" | "SL">("TP");
  const [partialFill, setPartialFill] = useState(true);
  
  // Limit order deposit dropdown states
  const [limitDepositAsset, setLimitDepositAsset] = useState<"ETH" | "USDC" | "USDT" | "fxUSD" | "stETH" | "wstETH">("ETH");
  const [limitDepositDropdownOpen, setLimitDepositDropdownOpen] = useState(false);
  
  // Deposit asset dropdown
  const [depositAsset, setDepositAsset] = useState<"ETH" | "USDC" | "USDT" | "fxUSD" | "stETH" | "wstETH">("ETH");
  const [depositDropdownOpen, setDepositDropdownOpen] = useState(false);
  
  const depositAssets = [
    { symbol: "ETH", name: "Ethereum", icon: ethIcon },
    { symbol: "USDC", name: "USD Coin", icon: usdcIcon },
    { symbol: "USDT", name: "Tether", icon: usdtIcon },
    { symbol: "fxUSD", name: "fxUSD", icon: fxusdIcon },
    { symbol: "stETH", name: "Staked ETH", icon: stethIcon },
    { symbol: "wstETH", name: "Wrapped stETH", icon: stethIcon }
  ];
  
  // Filter states
  const [filterAsset, setFilterAsset] = useState("all");
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  
  // Order state and dialog states
  const [isOrderActive, setIsOrderActive] = useState(false);
  const [openPositionDialogOpen, setOpenPositionDialogOpen] = useState(false);
  const [closePositionDialogOpen, setClosePositionDialogOpen] = useState(false);

  // Mock data for positions
  const positions: Position[] = [
    { asset: "BTC", side: "long", amountValue: 0.50, symbol: "BTC", entryPrice: 67250.00, unpnl: 4875.40, unpnlPercent: 14.50, liqPrice: 53800.00 },
    { asset: "ETH", side: "short", amountValue: 2.50, symbol: "ETH", entryPrice: 3420.00, unpnl: -125.50, unpnlPercent: -1.47, liqPrice: 4275.00 },
    { asset: "SOL", side: "long", amountValue: 100.00, symbol: "SOL", entryPrice: 142.50, unpnl: 7251.00, unpnlPercent: 50.90, liqPrice: 114.00 },
    { asset: "AVAX", side: "long", amountValue: 50.00, symbol: "AVAX", entryPrice: 28.75, unpnl: 2.50, unpnlPercent: 0.17, liqPrice: 23.00 },
  ];

  // Mock data for open orders
  const openOrders: OpenOrder[] = [
    { asset: "BTC", type: "Limit", side: "long", price: 114250.00, positionSize: "0.25 BTC", payableAmount: "$28,562.50", triggerCondition: "Mark ≥ 114,250", status: "filled", expiration: "2025-10-15", creation: "2025-09-25" },
    { asset: "ETH", type: "Take Profit", side: "short", price: 3050.00, positionSize: "1.50 ETH", payableAmount: "$4,575.00", triggerCondition: "Mark ≤ 3,050", status: "canceled", expiration: "2025-10-20", creation: "2025-09-26" },
    { asset: "SOL", type: "Stop Market", side: "long", price: 195.00, positionSize: "50.00 SOL", payableAmount: "$9,750.00", triggerCondition: "Mark ≥ 195", status: "filled", expiration: "2025-10-18", creation: "2025-09-27" },
  ];

  // Mock data for orders history
  const ordersHistory: OrderHistory[] = [
    { asset: "BTC", type: "Market", side: "long", avgPrice: 113245.50, positionSize: "0.50 BTC", payableAmount: "$56,622.75", triggerCondition: "Market Price", status: "filled", expiration: "2025-10-10", creation: "2025-09-20" },
    { asset: "ETH", type: "Limit", side: "short", avgPrice: 4210.25, positionSize: "2.50 ETH", payableAmount: "$10,525.63", triggerCondition: "Mark ≤ 4,210", status: "filled", expiration: "2025-10-12", creation: "2025-09-22" },
    { asset: "BNB", type: "Stop Limit", side: "short", avgPrice: 985.00, positionSize: "5.00 BNB", payableAmount: "$4,925.00", triggerCondition: "Mark ≤ 985", status: "canceled", expiration: "2025-10-08", creation: "2025-09-18" },
  ];

  // Mock data for transaction history
  const transactionHistory: Transaction[] = [
    { dateTime: "2025-09-29 13:25:42", type: "Trade", asset: "BTC", amount: "+0.50 BTC", fee: "0.00 BTC", status: "completed" },
    { dateTime: "2025-09-28 09:15:33", type: "Withdrawal", asset: "ETH", amount: "-5.25 ETH", fee: "0.00 ETH", status: "completed" },
    { dateTime: "2025-09-27 15:42:18", type: "Deposit", asset: "SOL", amount: "+150.00 SOL", fee: "0.00", status: "completed" },
  ];

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : sortDirection === 'desc' ? null : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const handleOrderToggle = () => {
    if (!isOpen) {
      // On Close tab - always show close position dialog
      setClosePositionDialogOpen(true);
    } else if (isOrderActive) {
      setClosePositionDialogOpen(true);
    } else {
      setOpenPositionDialogOpen(true);
    }
  };

  const handleClosePosition = () => {
    setIsOrderActive(false);
  };

  const handleSubmitTransaction = () => {
    setIsOrderActive(true);
  };

  // Click outside to close asset dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (assetDropdownRef.current && !assetDropdownRef.current.contains(event.target as Node)) {
        setAssetDropdownOpen(false);
      }
    };

    if (assetDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [assetDropdownOpen]);

  const sortedPositions = useMemo(() => {
    if (!sortColumn || !sortDirection) return positions.filter(p => filterAsset === 'all' || p.asset === filterAsset);
    
    const filtered = positions.filter(p => filterAsset === 'all' || p.asset === filterAsset);
    return [...filtered].sort((a, b) => {
      let aVal: any = a[sortColumn as keyof Position];
      let bVal: any = b[sortColumn as keyof Position];
      
      if (typeof aVal === 'string') {
        return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    });
  }, [sortColumn, sortDirection, filterAsset]);

  const sortedOpenOrders = useMemo(() => {
    if (!sortColumn || !sortDirection) return openOrders.filter(o => filterAsset === 'all' || o.asset === filterAsset);
    
    const filtered = openOrders.filter(o => filterAsset === 'all' || o.asset === filterAsset);
    return [...filtered].sort((a, b) => {
      let aVal: any = a[sortColumn as keyof OpenOrder];
      let bVal: any = b[sortColumn as keyof OpenOrder];
      
      if (typeof aVal === 'string') {
        return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    });
  }, [sortColumn, sortDirection, filterAsset]);

  const sortedOrdersHistory = useMemo(() => {
    if (!sortColumn || !sortDirection) return ordersHistory.filter(o => filterAsset === 'all' || o.asset === filterAsset);
    
    const filtered = ordersHistory.filter(o => filterAsset === 'all' || o.asset === filterAsset);
    return [...filtered].sort((a, b) => {
      let aVal: any = a[sortColumn as keyof OrderHistory];
      let bVal: any = b[sortColumn as keyof OrderHistory];
      
      if (typeof aVal === 'string') {
        return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    });
  }, [sortColumn, sortDirection, filterAsset]);

  const sortedTransactions = useMemo(() => {
    if (!sortColumn || !sortDirection) return transactionHistory;
    
    return [...transactionHistory].sort((a, b) => {
      let aVal: any = a[sortColumn as keyof Transaction];
      let bVal: any = b[sortColumn as keyof Transaction];
      
      if (typeof aVal === 'string') {
        return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    });
  }, [sortColumn, sortDirection]);

  const assets = [
    { symbol: "BTC", name: "Bitcoin", leverage: "7x", price: 113755.80, change: 1.70, volume: 20018042256, isFavorite: true },
    { symbol: "ETH", name: "Ethereum", leverage: "7x", price: 4186.90, change: 1.03, volume: 5599184627, isFavorite: true },
  ];

  const filteredAssets = assets;

  // Use the symbol directly as the base asset
  const baseAsset = selectedAsset.symbol;

  return (
    <div className="min-h-screen flex flex-col">
      <FX_Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-2 w-full">
        <h1 className="text-xl font-bold mb-2 tracking-tight">TRADE</h1>

        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_320px] gap-3">
          {/* Left Column - Chart */}
          <div className="flex flex-col lg:block space-y-3 min-w-0 order-2 lg:order-1">
            {/* Trading Chart */}
            <div className="bg-card border border-border-prominent rounded h-[380px] md:h-[440px] lg:h-[520px] flex flex-col order-2 lg:order-1 overflow-visible">
              {/* Chart Navigation */}
              <div className="p-2 border-b border-border flex flex-col md:flex-row justify-between gap-2 relative z-10">
                <div className="relative" ref={assetDropdownRef}>
                  <button 
                    onClick={() => setAssetDropdownOpen(!assetDropdownOpen)}
                    className="flex items-center gap-1.5 px-2 py-1.5 bg-primary border border-border-prominent rounded hover:opacity-90 transition-all duration-200 text-[11px] w-[120px]"
                  >
                    <img 
                      src={selectedAsset.symbol === "BTC" ? btcIcon : ethIcon} 
                      alt={selectedAsset.symbol}
                      className="w-5 h-5 rounded-full flex-shrink-0"
                    />
                    <div className="text-left flex-1 min-w-0">
                      <div className="font-semibold">{selectedAsset.symbol}/USD</div>
                      <div className="text-[10px] text-muted-foreground truncate">{selectedAsset.name}</div>
                    </div>
                    <svg 
                      className={`w-2.5 h-2.5 transition-transform duration-300 flex-shrink-0 ${assetDropdownOpen ? 'rotate-180' : ''}`} 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                    >
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  </button>

                  {/* Asset Dropdown */}
                  {assetDropdownOpen && (
                    <div className="absolute top-full left-0 mt-2 w-full md:w-[520px] bg-card border border-border rounded-lg shadow-lg z-50 max-h-[60vh] overflow-auto md:overflow-hidden animate-fade-in origin-top">
                      <div className="border-t border-border">
                        <div className="px-3 py-1.5 text-[9px] text-muted-foreground font-medium bg-secondary">
                          <div className="grid grid-cols-[110px_95px_90px_135px] gap-x-[14px] items-center">
                            <span>ASSETS</span>
                            <span className="text-right">LAST PRICE</span>
                            <span className="text-right">24H CHANGE</span>
                            <span className="text-right">24H VOL(USDT)</span>
                          </div>
                        </div>
                        <div>
                          {filteredAssets.length > 0 ? filteredAssets.map((asset) => (
                            <button
                              key={asset.symbol}
                              onClick={() => {
                                setSelectedAsset({ symbol: asset.symbol, name: asset.name, price: asset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) });
                                setAssetDropdownOpen(false);
                              }}
                              className={`block w-full px-3 py-1.5 hover:bg-primary/50 transition-colors text-[10px] ${
                                selectedAsset.symbol === asset.symbol ? 'bg-primary/50' : 'bg-card'
                              }`}
                            >
                              <div className="grid grid-cols-[110px_95px_90px_135px] gap-x-[14px] items-center">
                                <div className="flex items-center gap-1.5">
                                   <img 
                                    src={asset.symbol === "BTC" ? btcIcon : ethIcon} 
                                    alt={asset.symbol}
                                    className="w-4 h-4 rounded-full"
                                  />
                                  <span className="font-semibold">{asset.symbol}/USD</span>
                                  <span className="text-[9px] bg-secondary px-1 py-0.5 rounded">{asset.leverage}</span>
                                </div>
                                <span className="text-right tabular-nums">{asset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                <span className={`text-right tabular-nums ${asset.change >= 0 ? 'positive' : 'negative'}`}>
                                  {asset.change >= 0 ? '+' : ''}{asset.change.toFixed(2)}%
                                </span>
                                <span className="text-muted-foreground text-right tabular-nums">{asset.volume.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
                              </div>
                            </button>
                          )) : (
                            <div className="px-3 py-8 text-center text-[10px] text-muted-foreground">
                              No assets found
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[10px]">
                  <div>
                    <div className="text-muted-foreground mb-0.5">Mark</div>
                    <div className="font-semibold">113,760.7</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-0.5">Index</div>
                    <div className="font-semibold">113,789.0</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-0.5">24h volume</div>
                    <div className="font-semibold">708.83M</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-0.5">Open Interest</div>
                    <div className="font-semibold">20.018</div>
                  </div>
                </div>
              </div>

              {/* Chart Placeholder */}
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                Trading chart would go here
              </div>
            </div>

            {/* Positions Section */}
            <div className="bg-card border border-border-prominent rounded p-2 h-[300px] md:h-[320px] flex flex-col order-3 lg:order-2">

              <div className="overflow-x-auto -mx-2 md:mx-0 mb-2">
                <div className="inline-flex md:grid md:grid-cols-3 min-w-full bg-primary rounded px-0.5 md:px-0">
                  {['positions', 'open-orders', 'orders-history'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveOrdersTab(tab)}
                      className={`flex-shrink-0 py-1.5 px-2 text-[10px] transition-all whitespace-nowrap touch-manipulation ${
                        activeOrdersTab === tab ? 'bg-background text-foreground font-medium' : 'text-muted-foreground'
                      }`}
                    >
                      {tab === 'positions' ? 'My Position' : tab === 'open-orders' ? 'Limit Open Orders' : 'Limit Order History'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-auto">
                {activeOrdersTab === 'positions' && (
                  <div className="space-y-2">
                    {/* Long ETH - Expanded */}
                    <div className="bg-card border border-border-prominent rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-3">
                        <img src={ethIcon} alt="ETH" className="w-6 h-6 rounded-full" />
                        <span className="font-semibold text-sm">Long ETH</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 text-[10px]">
                        <div>
                          <div className="text-muted-foreground mb-1">Current Size</div>
                          <div className="font-semibold">$0</div>
                          <div className="text-muted-foreground text-[9px]">≈ - ETH</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground mb-1">xPOSITION Size</div>
                          <div className="font-semibold">$0</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground mb-1">PnL %</div>
                          <div className="font-semibold negative">-%</div>
                          <div className="positive text-[9px]">$0</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground mb-1">Entry Price</div>
                          <div className="font-semibold">$0</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground mb-1 flex items-center gap-1">
                            Oracle Price
                            <TooltipProvider delayDuration={100}>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                                </TooltipTrigger>
                                <TooltipContent side="top" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                                  Chainlink oracle price is used to calculate risk parameters
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                          <div className="font-semibold">$3,612.76</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground mb-1 flex items-center gap-1">
                            Funding
                            <TooltipProvider delayDuration={100}>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                                </TooltipTrigger>
                                <TooltipContent side="top" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                                  <div className="space-y-2">
                                    <p>This market operates with zero funding most of the time. Funding only activates during times when USDC supply is low in the stability pool.</p>
                                    <p>Because USDC levels in the Stability Pool are low, a Funding fee is being charged.</p>
                                    <p>Click <span className="underline cursor-pointer">here</span> to learn more about how this mechanism works.</p>
                                  </div>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                          <div className="font-semibold text-red-400">On <span className="text-foreground">(0.0048%)</span></div>
                        </div>
                        <div>
                          <div className="text-muted-foreground mb-1 flex items-center gap-1">
                            Liq. Brake
                            <TooltipProvider delayDuration={100}>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                                </TooltipTrigger>
                                <TooltipContent side="top" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                                  The price at which your position is rebalanced to prevent a potential liquidation. This will automatically be executed for you by f(x) Protocol. A 2.5% bounty will be charged each time liquidation brake is applied.
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                          <div className="font-semibold">$0 (-<span className="negative">%</span>)</div>
                        </div>
                      </div>
                    </div>

                    {/* Header row for collapsed boxes */}
                    <div className="bg-secondary/50 rounded-lg px-3 py-2 grid grid-cols-[140px_1fr_1fr_1fr_1fr_40px] gap-2 items-center text-[10px] text-muted-foreground font-medium">
                      <div></div>
                      <div className="text-center">Current Size</div>
                      <div className="text-center">xPOSITION Size</div>
                      <div className="text-center">PnL %</div>
                      <div className="text-center flex items-center justify-center gap-1">
                        Liq. Brake
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                            </TooltipTrigger>
                            <TooltipContent side="top" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                              The price at which your position is rebalanced to prevent a potential liquidation. This will automatically be executed for you by f(x) Protocol. A 2.5% bounty will be charged each time liquidation brake is applied.
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <div></div>
                    </div>

                    {/* Long BTC */}
                    <div className="bg-card border border-border-prominent rounded-lg px-3 py-2.5 grid grid-cols-[140px_1fr_1fr_1fr_1fr_40px] gap-2 items-center text-[11px] hover:bg-card/80 transition-colors">
                      <div className="flex items-center gap-2">
                        <img src={btcIcon} alt="BTC" className="w-6 h-6 rounded-full" />
                        <span className="font-semibold">Long BTC</span>
                      </div>
                      <div className="text-center font-semibold">$0</div>
                      <div className="text-center font-semibold">$0</div>
                      <div className="text-center font-semibold negative">-%</div>
                      <div className="text-center font-semibold">$0 (-<span className="negative">%</span>)</div>
                      <button className="p-1 hover:bg-secondary rounded justify-self-end">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="9 18 15 12 9 6"/>
                        </svg>
                      </button>
                    </div>

                    {/* Short ETH */}
                    <div className="bg-card border border-border-prominent rounded-lg px-3 py-2.5 grid grid-cols-[140px_1fr_1fr_1fr_1fr_40px] gap-2 items-center text-[11px] hover:bg-card/80 transition-colors">
                      <div className="flex items-center gap-2">
                        <img src={ethIcon} alt="ETH" className="w-6 h-6 rounded-full" />
                        <span className="font-semibold">Short ETH</span>
                      </div>
                      <div className="text-center font-semibold">- ETH</div>
                      <div className="text-center font-semibold">$0</div>
                      <div className="text-center font-semibold negative">-%</div>
                      <div className="text-center font-semibold">$0 (-<span className="negative">%</span>)</div>
                      <button className="p-1 hover:bg-secondary rounded justify-self-end">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="9 18 15 12 9 6"/>
                        </svg>
                      </button>
                    </div>

                    {/* Short BTC */}
                    <div className="bg-card border border-border-prominent rounded-lg px-3 py-2.5 grid grid-cols-[140px_1fr_1fr_1fr_1fr_40px] gap-2 items-center text-[11px] hover:bg-card/80 transition-colors">
                      <div className="flex items-center gap-2">
                        <img src={btcIcon} alt="BTC" className="w-6 h-6 rounded-full" />
                        <span className="font-semibold">Short BTC</span>
                      </div>
                      <div className="text-center font-semibold">- WBTC</div>
                      <div className="text-center font-semibold">$0</div>
                      <div className="text-center font-semibold negative">-%</div>
                      <div className="text-center font-semibold">$0 (-<span className="negative">%</span>)</div>
                      <button className="p-1 hover:bg-secondary rounded justify-self-end">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="9 18 15 12 9 6"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                )}

                {activeOrdersTab === 'open-orders' && (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[1200px]">
                      <thead className="bg-secondary">
                        <tr className="border-b border-border">
                          <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">
                            <button onClick={() => handleSort('asset')} className="flex items-center gap-1 hover:text-foreground">
                              ASSET <ArrowUpDown className="w-3 h-3" />
                            </button>
                          </th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">
                            <button onClick={() => handleSort('type')} className="flex items-center gap-1 hover:text-foreground ml-auto">
                              TYPE <ArrowUpDown className="w-3 h-3" />
                            </button>
                          </th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">DIRECTION</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">
                            <button onClick={() => handleSort('price')} className="flex items-center gap-1 hover:text-foreground ml-auto">
                              PRICE <ArrowUpDown className="w-3 h-3" />
                            </button>
                          </th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">POSITION SIZE</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">PAYABLE AMOUNT</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">TRIGGER CONDITION</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">
                            <button onClick={() => handleSort('status')} className="flex items-center gap-1 hover:text-foreground ml-auto">
                              STATUS <ChevronDown className="w-3 h-3" />
                            </button>
                          </th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">EXPIRATION</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">CREATION</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">ACTION</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedOpenOrders.map((order, idx) => (
                          <tr key={idx} className="border-t border-border hover:bg-secondary/50">
                            <td className="py-2 px-3 text-[10px] font-semibold">{order.asset}</td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.type}</td>
                            <td className="py-2 px-3 text-[10px] text-right">
                              <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-medium ${
                                order.side === 'long' ? 'bg-green-900/80 text-green-400' : 'bg-red-900/80 text-red-400'
                              }`}>
                                {order.side.toUpperCase()}
                              </span>
                            </td>
                            <td className="py-2 px-3 text-[10px] text-right">${order.price.toFixed(2)}</td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.positionSize}</td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.payableAmount}</td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.triggerCondition}</td>
                            <td className="py-2 px-3 text-right">
                              <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-medium ${
                                order.status === 'filled' ? 'bg-green-900/80 text-green-400' : 'bg-red-900/60 text-red-400'
                              }`}>
                                {order.status.toUpperCase()}
                              </span>
                            </td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.expiration}</td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.creation}</td>
                            <td className="py-2 px-3 text-right">
                              <button className="px-2 py-1 bg-red-900/60 text-red-400 text-[9px] rounded hover:bg-red-900/80 font-medium">
                                Cancel
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeOrdersTab === 'orders-history' && (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[1200px]">
                      <thead className="bg-secondary">
                        <tr className="border-b border-border">
                          <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">
                            <button onClick={() => handleSort('asset')} className="flex items-center gap-1 hover:text-foreground">
                              ASSET <ArrowUpDown className="w-3 h-3" />
                            </button>
                          </th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">
                            <button onClick={() => handleSort('type')} className="flex items-center gap-1 hover:text-foreground ml-auto">
                              TYPE <ArrowUpDown className="w-3 h-3" />
                            </button>
                          </th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">DIRECTION</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">
                            <button onClick={() => handleSort('avgPrice')} className="flex items-center gap-1 hover:text-foreground ml-auto">
                              PRICE <ArrowUpDown className="w-3 h-3" />
                            </button>
                          </th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">POSITION SIZE</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">PAYABLE AMOUNT</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">TRIGGER CONDITION</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">
                            <button onClick={() => handleSort('status')} className="flex items-center gap-1 hover:text-foreground ml-auto">
                              STATUS <ChevronDown className="w-3 h-3" />
                            </button>
                          </th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">EXPIRATION</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">CREATION</th>
                          <th className="text-right py-2 px-3 text-[10px] font-medium text-muted-foreground">ACTION</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedOrdersHistory.map((order, idx) => (
                          <tr key={idx} className="border-t border-border hover:bg-secondary/50">
                            <td className="py-2 px-3 text-[10px] font-semibold">{order.asset}</td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.type}</td>
                            <td className="py-2 px-3 text-[10px] text-right">
                              <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-medium ${
                                order.side === 'long' ? 'bg-green-900/80 text-green-400' : 'bg-red-900/80 text-red-400'
                              }`}>
                                {order.side.toUpperCase()}
                              </span>
                            </td>
                            <td className="py-2 px-3 text-[10px] text-right">${order.avgPrice.toFixed(2)}</td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.positionSize}</td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.payableAmount}</td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.triggerCondition}</td>
                            <td className="py-2 px-3 text-right">
                              <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-medium ${
                                order.status === 'filled' ? 'bg-green-900/80 text-green-400' : 'bg-red-900/60 text-red-400'
                              }`}>
                                {order.status.toUpperCase()}
                              </span>
                            </td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.expiration}</td>
                            <td className="py-2 px-3 text-[10px] text-right">{order.creation}</td>
                            <td className="py-2 px-3 text-right">
                              <button className="px-2 py-1 bg-red-900/60 text-red-400 text-[9px] rounded hover:bg-red-900/80 font-medium">
                                Cancel
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

              </div>
            </div>
          </div>

          {/* Right Column - Trading Panel */}
          <div className="bg-card border border-border-prominent rounded p-2 lg:sticky lg:top-[80px] space-y-1.5 h-fit order-1 lg:order-2 relative">
            {/* Top Section - Wallet & Deposit */}
            <div className="flex justify-end items-center">
              <div className="flex items-center gap-1.5 relative">
                <button 
                  onClick={() => setSettingsOpen(!settingsOpen)}
                  className="p-1.5 bg-primary border border-border rounded hover:opacity-90 transition-colors" 
                  title="Settings"
                >
                  <Settings className="w-3 h-3" />
                </button>

                {/* Settings Dropdown */}
                {settingsOpen && (
                  <div className="absolute top-full right-0 mt-2 w-72 bg-card border border-border rounded-lg shadow-lg z-50 animate-fade-in origin-top">
                    <div className="p-3">
                      <div className="flex justify-between items-center mb-3">
                        <h2 className="text-[11px] font-semibold tracking-tight">Settings</h2>
                        <button 
                          onClick={() => setSettingsOpen(false)}
                          className="p-0.5 hover:bg-primary rounded transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"/>
                            <line x1="6" y1="6" x2="18" y2="18"/>
                          </svg>
                        </button>
                      </div>

                      {/* Slippage Tolerance */}
                      <div className="mb-3">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-medium">Slippage tolerance</span>
                          <span className="text-[10px] font-semibold">{slippageTolerance === "auto" ? "0.3%" : slippageTolerance}</span>
                        </div>
                        <div className="grid grid-cols-5 gap-1.5">
                          <button
                            onClick={() => setSlippageTolerance("auto")}
                            className={`py-1.5 rounded text-[10px] font-medium transition-colors ${
                              slippageTolerance === "auto" 
                                ? "bg-primary text-primary-foreground" 
                                : "bg-primary/50 text-muted-foreground hover:bg-primary"
                            }`}
                          >
                            Auto
                          </button>
                          <button
                            onClick={() => setSlippageTolerance("0.1%")}
                            className={`py-1.5 rounded text-[10px] font-medium transition-colors ${
                              slippageTolerance === "0.1%" 
                                ? "bg-primary text-primary-foreground" 
                                : "bg-primary/50 text-muted-foreground hover:bg-primary"
                            }`}
                          >
                            0.1%
                          </button>
                          <button
                            onClick={() => setSlippageTolerance("0.5%")}
                            className={`py-1.5 rounded text-[10px] font-medium transition-colors ${
                              slippageTolerance === "0.5%" 
                                ? "bg-primary text-primary-foreground" 
                                : "bg-primary/50 text-muted-foreground hover:bg-primary"
                            }`}
                          >
                            0.5%
                          </button>
                          <button
                            onClick={() => setSlippageTolerance("1%")}
                            className={`py-1.5 rounded text-[10px] font-medium transition-colors ${
                              slippageTolerance === "1%" 
                                ? "bg-primary text-primary-foreground" 
                                : "bg-primary/50 text-muted-foreground hover:bg-primary"
                            }`}
                          >
                            1%
                          </button>
                          <button
                            onClick={() => setSlippageTolerance("custom")}
                            className={`py-1.5 rounded text-[10px] font-medium transition-colors ${
                              slippageTolerance === "custom" 
                                ? "bg-primary text-primary-foreground" 
                                : "bg-primary/50 text-muted-foreground hover:bg-primary"
                            }`}
                          >
                            Custom
                          </button>
                        </div>
                      </div>

                      {/* Route Selection */}
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-medium">Route Selection</span>
                        <button
                          onClick={() => setRouteSelection(!routeSelection)}
                          className={`relative w-9 h-5 rounded-full transition-colors ${
                            routeSelection ? "bg-primary" : "bg-secondary"
                          }`}
                        >
                          <div
                            className={`absolute top-0.5 w-4 h-4 bg-foreground rounded-full transition-transform ${
                              routeSelection ? "translate-x-5" : "translate-x-0.5"
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Long/Short Toggle */}
            <div className="grid grid-cols-2 gap-0 border-b border-border">
              <button
                onClick={() => setIsBuy(true)}
                className={`py-2 text-[11px] font-semibold transition-all border-b-2 ${
                  isBuy 
                    ? 'text-green-500 border-green-500' 
                    : 'text-muted-foreground border-transparent hover:text-foreground'
                }`}
              >
                Long
              </button>
              <button
                onClick={() => setIsBuy(false)}
                className={`py-2 text-[11px] font-semibold transition-all border-b-2 ${
                  !isBuy 
                    ? 'text-red-500 border-red-500' 
                    : 'text-muted-foreground border-transparent hover:text-foreground'
                }`}
              >
                Short
              </button>
            </div>

            {/* Separator */}
            <div className="border-t border-border/50"></div>

            {/* Open/Close Toggle */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setIsOpen(true)}
                className={`py-1 rounded text-[11px] font-semibold transition-all ${
                  isOpen 
                    ? 'bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 shadow-md transition-colors'
                    : 'bg-primary/50 text-muted-foreground/50 border border-border/50 hover:bg-primary/70 hover:text-foreground hover:border-border'
                }`}
              >
                Open
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className={`py-1 rounded text-[11px] font-semibold transition-all ${
                  !isOpen 
                    ? 'bg-card text-white border border-red-500 hover:bg-red-500/10 shadow-md' 
                    : 'bg-primary/50 text-muted-foreground/50 border border-border/50 hover:bg-primary/70 hover:text-foreground hover:border-border'
                }`}
              >
                Close
              </button>
            </div>

            {/* Order Type Tabs */}
            <div className="flex gap-2">
              {['market', 'limit'].map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveOrderType(type)}
                  className={`py-1 px-3 rounded text-[10px] font-medium transition-all ${
                    activeOrderType === type 
                      ? 'bg-accent text-accent-foreground border border-muted-foreground/30' 
                      : 'bg-card/50 text-muted-foreground/50 border border-border/50 hover:bg-accent/20 hover:text-foreground hover:border-border'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>

            {/* Market Order Content */}
            {activeOrderType === 'market' && (
              <>
                {/* Deposit Dropdown */}
                <div>
                  <label className="text-[10px] text-muted-foreground block mb-1">{isOpen ? 'Deposit' : 'Reduce Position'}</label>
                  <div className="relative">
                    <button
                      onClick={() => setDepositDropdownOpen(!depositDropdownOpen)}
                      className="w-full flex items-center justify-between px-3 py-2 bg-secondary border border-border rounded hover:border-muted-foreground/50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <img 
                          src={depositAssets.find(a => a.symbol === depositAsset)?.icon} 
                          alt={depositAsset}
                          className="w-5 h-5 rounded-full"
                        />
                        <span className="text-[11px] font-medium">{depositAsset}</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${depositDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {depositDropdownOpen && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-xl z-[100] overflow-hidden">
                        {depositAssets.map((asset) => (
                          <button
                            key={asset.symbol}
                            onClick={() => {
                              setDepositAsset(asset.symbol as any);
                              setDepositDropdownOpen(false);
                            }}
                            className={`w-full flex items-center gap-2 px-3 py-2 hover:bg-secondary/80 transition-colors ${
                              depositAsset === asset.symbol ? 'bg-secondary' : ''
                            }`}
                          >
                            <img 
                              src={asset.icon} 
                              alt={asset.symbol}
                              className="w-5 h-5 rounded-full"
                            />
                            <span className="text-[11px] font-medium">{asset.symbol}</span>
                            <span className="text-[10px] text-muted-foreground">{asset.name}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Size Input - Close Section */}
                {!isOpen && (
                  <div>
                    <label className="text-[10px] text-muted-foreground block mb-1">Size</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        placeholder="0.00"
                        className="w-full px-2 py-1.5 bg-secondary border border-border rounded text-[11px] pr-20 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <span className="absolute right-[52px] top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">{depositAsset}</span>
                      <button className="absolute right-1.5 top-1/2 -translate-y-1/2 h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                        Max
                      </button>
                    </div>
                  </div>
                )}

                {/* Size Input - Open Section */}
                {isOpen && (
                  <div>
                    <label className="text-[10px] text-muted-foreground block mb-1">Size</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        placeholder="0.00"
                        className="w-full px-2 py-1.5 bg-secondary border border-border rounded text-[11px] pr-20 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <span className="absolute right-[52px] top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">{depositAsset}</span>
                      <button className="absolute right-1.5 top-1/2 -translate-y-1/2 h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                        Max
                      </button>
                    </div>
                  </div>
                )}

                {/* Leverage Slider */}
                <div>
                  <label className="text-[10px] text-muted-foreground block mb-1.5">{isOpen ? 'Leverage' : 'Percentage'}</label>
                  <div className="relative">
                    <input 
                      type="range" 
                      min="1" 
                      max="7" 
                      value={leverage}
                      onChange={(e) => setLeverage(Number(e.target.value))}
                      className="w-full h-1 bg-secondary rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-foreground"
                    />
                    <div className="flex justify-between items-center mt-1.5">
                      <span className="text-[10px] text-muted-foreground">{leverage}x</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <label className="text-[10px] text-muted-foreground">{isOpen ? 'Input Leverage' : 'Input Percentage'}</label>
                    <div className="relative w-16">
                      <input 
                        type="number"
                        min="1"
                        max="7"
                        value={leverage}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (val >= 1 && val <= 7) {
                            setLeverage(val);
                          }
                        }}
                        className="w-full px-2 py-1.5 pr-3 bg-secondary border border-border rounded text-[11px] text-left focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                        placeholder="1-7"
                      />
                      <span className="absolute right-[6px] top-1/2 -translate-y-1/2 text-[11px] text-muted-foreground pointer-events-none">{isOpen ? 'x' : '%'}</span>
                    </div>
                  </div>
                </div>

                {/* Place/Close Order Button */}
                <button 
                  onClick={handleOrderToggle}
                  className={`w-full py-2.5 rounded text-[11px] font-semibold transition-colors ${
                    isOrderActive 
                      ? 'bg-background text-white border border-red-500 hover:bg-red-500/10' 
                      : 'bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10'
                  }`}
                >
                  {!isOpen ? 'Close Position' : (isOrderActive ? 'Close Position' : 'Place Order')}
                </button>
              </>
            )}

            {/* Limit Order Content */}
            {activeOrderType === 'limit' && (
              <>
                {/* Deposit Token Dropdown */}
                <div>
                  <label className="text-[10px] text-muted-foreground block mb-1">Deposit Token</label>
                  <div className="relative">
                    <button
                      onClick={() => setLimitDepositDropdownOpen(!limitDepositDropdownOpen)}
                      className="w-full flex items-center justify-between px-3 py-2 bg-secondary border border-border rounded hover:border-muted-foreground/50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <img 
                          src={depositAssets.find(a => a.symbol === limitDepositAsset)?.icon} 
                          alt={limitDepositAsset}
                          className="w-5 h-5 rounded-full"
                        />
                        <span className="text-[11px] font-medium">{limitDepositAsset}</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${limitDepositDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {limitDepositDropdownOpen && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-xl z-[100] overflow-hidden">
                        {depositAssets.map((asset) => (
                          <button
                            key={asset.symbol}
                            onClick={() => {
                              setLimitDepositAsset(asset.symbol as any);
                              setLimitDepositDropdownOpen(false);
                            }}
                            className={`w-full flex items-center gap-2 px-3 py-2 hover:bg-secondary/80 transition-colors ${
                              limitDepositAsset === asset.symbol ? 'bg-secondary' : ''
                            }`}
                          >
                            <img 
                              src={asset.icon} 
                              alt={asset.symbol}
                              className="w-5 h-5 rounded-full"
                            />
                            <span className="text-[11px] font-medium">{asset.symbol}</span>
                            <span className="text-[10px] text-muted-foreground">{asset.name}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Size Input - Close Section */}
                {!isOpen && (
                  <div>
                    <label className="text-[10px] text-muted-foreground block mb-1">Size</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        placeholder="0.00"
                        className="w-full px-2 py-1.5 bg-secondary border border-border rounded text-[11px] pr-20 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <span className="absolute right-[52px] top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">{limitDepositAsset}</span>
                      <button className="absolute right-1.5 top-1/2 -translate-y-1/2 h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                        Max
                      </button>
                    </div>
                  </div>
                )}

                {/* Size Input - Open Section */}
                {isOpen && (
                  <div>
                    <label className="text-[10px] text-muted-foreground block mb-1">Size</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        placeholder="0.00"
                        className="w-full px-2 py-1.5 bg-secondary border border-border rounded text-[11px] pr-20 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <span className="absolute right-[52px] top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">{limitDepositAsset}</span>
                      <button className="absolute right-1.5 top-1/2 -translate-y-1/2 h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                        Max
                      </button>
                    </div>
                  </div>
                )}

                {/* Leverage Slider */}
                <div>
                  <label className="text-[10px] text-muted-foreground block mb-1.5">Leverage</label>
                  <div className="relative">
                    <input 
                      type="range" 
                      min="1" 
                      max="100" 
                      value={limitSliderValue}
                      onChange={(e) => setLimitSliderValue(Number(e.target.value))}
                      className="w-full h-1 bg-secondary rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-foreground"
                    />
                    <div className="flex justify-between items-center mt-1.5">
                      <span className="text-[10px] text-muted-foreground">{limitSliderValue}%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <label className="text-[10px] text-muted-foreground">Input Leverage</label>
                    <div className="relative w-16">
                      <input 
                        type="number"
                        min="1"
                        max="100"
                        value={limitSliderValue}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (val >= 1 && val <= 100) {
                            setLimitSliderValue(val);
                          }
                        }}
                        className="w-full px-2 py-1.5 pr-3 bg-secondary border border-border rounded text-[11px] text-left focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                        placeholder="1-100"
                      />
                      <span className="absolute right-[6px] top-1/2 -translate-y-1/2 text-[11px] text-muted-foreground pointer-events-none">%</span>
                    </div>
                  </div>
                </div>

                {/* Receive */}
                <div>
                  <label className="text-[10px] text-muted-foreground block mb-1">Receive</label>
                  <input 
                    type="text" 
                    placeholder=""
                    className="w-full px-2 py-1.5 bg-secondary border border-border rounded text-[11px]"
                  />
                </div>

                {/* SL Price */}
                <div>
                  <label className="text-[10px] text-muted-foreground block mb-1">SL Price</label>
                  <input 
                    type="text" 
                    placeholder=""
                    className="w-full px-2 py-1.5 bg-secondary border border-border rounded text-[11px]"
                  />
                </div>

                {/* TP/SL with toggle */}
                <div className="flex justify-between items-center py-1.5 text-[11px]">
                  <span className="text-muted-foreground">TP/SL</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setTpSlMode("TP")}
                      className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
                        tpSlMode === "TP" 
                          ? 'bg-accent text-accent-foreground' 
                          : 'bg-secondary text-muted-foreground hover:bg-accent/50'
                      }`}
                    >
                      TP
                    </button>
                    <button
                      onClick={() => setTpSlMode("SL")}
                      className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
                        tpSlMode === "SL" 
                          ? 'bg-accent text-accent-foreground' 
                          : 'bg-secondary text-muted-foreground hover:bg-accent/50'
                      }`}
                    >
                      SL
                    </button>
                  </div>
                </div>

                {/* Trigger Condition */}
                <div className="flex justify-between items-center py-1.5 text-[11px]">
                  <span className="text-muted-foreground">Trigger Condition</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">&lt;0.11179 +1%</span>
                    <button className="text-muted-foreground/60 hover:text-muted-foreground hover:underline text-[10px]">Edit</button>
                  </div>
                </div>

                {/* Expiration */}
                <div>
                  <label className="text-[10px] text-muted-foreground block mb-1">Expiration</label>
                  <Menubar className="border-0 bg-transparent p-0 h-auto w-full">
                    <MenubarMenu>
                      <MenubarTrigger className="w-full px-2 py-1.5 bg-secondary border border-border rounded text-[11px] flex items-center justify-between hover:bg-secondary/80 transition-colors h-auto data-[state=open]:bg-secondary">
                        <span className="font-medium">{limitExpiration}</span>
                        <ChevronDown className="w-3 h-3 text-muted-foreground" />
                      </MenubarTrigger>
                      <MenubarContent className="bg-card border-border w-full min-w-[200px]">
                        {['1 Day', '7 Days', '14 Days'].map((exp) => (
                          <MenubarItem key={exp} asChild>
                            <button
                              onClick={() => setLimitExpiration(exp)}
                              className="w-full text-left text-[11px] hover:bg-primary/50 transition-colors cursor-pointer"
                            >
                              {exp}
                            </button>
                          </MenubarItem>
                        ))}
                      </MenubarContent>
                    </MenubarMenu>
                  </Menubar>
                </div>

                {/* Partial Fill with toggle */}
                <div className="flex justify-between items-center py-1.5 text-[11px]">
                  <span className="text-muted-foreground">Partial Fill</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPartialFill(true)}
                      className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
                        partialFill 
                          ? 'bg-accent text-accent-foreground' 
                          : 'bg-secondary text-muted-foreground hover:bg-accent/50'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => setPartialFill(false)}
                      className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
                        !partialFill 
                          ? 'bg-accent text-accent-foreground' 
                          : 'bg-secondary text-muted-foreground hover:bg-accent/50'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>

                {/* Position Leverage */}
                <div className="flex justify-between items-center py-1.5 text-[11px]">
                  <span className="text-muted-foreground">Position Leverage</span>
                  <span className="font-medium">2.3x</span>
                </div>

                {/* Place/Close Order Button */}
                <button className="w-full py-2.5 rounded text-[11px] font-medium bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                  {isOpen ? 'Place Order' : 'Close Position'}
                </button>
              </>
            )}

            {/* Order Value & Fees */}
            <div className="space-y-1 py-1.5 border-t border-border">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-muted-foreground">Order Value</span>
                <span>N/A</span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-muted-foreground">Fees</span>
                <span>0.0700% / 0.0400%</span>
              </div>
            </div>

            {/* Account Equity */}
            <div className="pt-1.5 border-t border-border">
              <h3 className="text-[11px] font-bold mb-1.5 tracking-tight">Account Equity</h3>
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-muted-foreground">Perps</span>
                  <span className="font-medium">$0.00</span>
                </div>
              </div>
            </div>

            {/* Perps Overview */}
            <div className="pt-1.5 border-t border-border">
              <h3 className="text-[11px] font-bold mb-1.5 tracking-tight">Perps Overview</h3>
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-muted-foreground">Balance</span>
                  <span className="font-medium">$0.00</span>
                </div>
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-muted-foreground">Unrealized PNL</span>
                  <span className="font-medium">$0.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      
      {/* Open Position Dialog */}
      <OpenPositionDialog
        open={openPositionDialogOpen}
        onOpenChange={setOpenPositionDialogOpen}
        onSubmit={handleSubmitTransaction}
        depositAsset={depositAsset}
        depositIcon={depositAssets.find(a => a.symbol === depositAsset)?.icon || ""}
      />
      
      {/* Close Position Confirmation Dialog */}
      <ClosePositionDialog
        open={closePositionDialogOpen}
        onOpenChange={setClosePositionDialogOpen}
        onConfirm={handleClosePosition}
      />
    </div>
  );
};

export default FX_Trade;