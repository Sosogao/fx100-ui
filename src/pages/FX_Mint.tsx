import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import FX_Header from "@/components/layout/FX_Header";
import Footer from "@/components/layout/Footer";
import { ChevronDown } from "lucide-react";
import fxusdLogo from "@/assets/fxusd.webp";
import ethLogo from "@/assets/ic_eth.svg";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Sample data for the Historical Borrow Cost chart
const generateHistoricalData = () => {
  const data = [];
  const startDate = new Date('2024-01-01');
  for (let i = 0; i < 365; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    
    // fxUSD stays near 0% with occasional small spikes
    const fxUSD = Math.random() < 0.1 ? Math.random() * 1.5 : 0;
    
    // Aave USDC fluctuates between 3-12%
    const aaveUSDC = 4 + Math.sin(i * 0.05) * 3 + Math.random() * 2;
    
    // crvUSD(WBTC) has more volatility, between 2-14%
    const crvUSD = 6 + Math.sin(i * 0.08) * 4 + Math.random() * 3 - (i > 200 ? 3 : 0);
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      fxUSD: Math.max(0, fxUSD),
      aaveUSDC: Math.max(0, aaveUSDC),
      crvUSD: Math.max(0, crvUSD),
    });
  }
  return data;
};

const historicalData = generateHistoricalData();

const HistoricalBorrowCostChart = () => {
  const [timeRange, setTimeRange] = useState<"All" | "1Y" | "6M" | "3M" | "1M">("1Y");

  const timeRanges = ["All", "1Y", "6M", "3M", "1M"] as const;

  const getFilteredData = () => {
    const now = historicalData.length;
    switch (timeRange) {
      case "1M": return historicalData.slice(-30);
      case "3M": return historicalData.slice(-90);
      case "6M": return historicalData.slice(-180);
      case "1Y": return historicalData.slice(-365);
      default: return historicalData;
    }
  };

  const filteredData = getFilteredData();

  return (
    <div className="bg-card border border-border-prominent rounded p-4">
      <h2 className="text-base font-bold mb-4">Historical Borrow Cost of fxUSD</h2>
      
      {/* Time Range Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        {timeRanges.map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-3 py-1 text-[10px] rounded-full border transition-colors ${
              timeRange === range
                ? "bg-primary/20 border-primary text-foreground"
                : "border-border text-muted-foreground hover:border-primary/50"
            }`}
          >
            {range}
          </button>
        ))}
      </div>
      {/* Chart */}

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={filteredData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 9, fill: 'hsl(var(--muted-foreground))' }}
              tickLine={false}
              axisLine={{ stroke: 'hsl(var(--border))' }}
              interval="preserveStartEnd"
            />
            <YAxis 
              tick={{ fontSize: 9, fill: 'hsl(var(--muted-foreground))' }}
              tickLine={false}
              axisLine={{ stroke: 'hsl(var(--border))' }}
              tickFormatter={(value) => `${value.toFixed(1)}%`}
              domain={[0, 16]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: '4px',
                fontSize: '10px'
              }}
              formatter={(value: number) => [`${value.toFixed(2)}%`]}
            />
            <Line 
              type="monotone" 
              dataKey="fxUSD" 
              stroke="#f97316" 
              strokeWidth={2}
              dot={false}
              name="fxUSD"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Last Updated */}
      <div className="flex items-center gap-3 mt-4">
        <span className="text-[10px] text-muted-foreground">Last updated: <span className="text-foreground">Dec 7, 2025</span></span>
      </div>
    </div>
  );
};

const FX_Mint = () => {
  const [activeTab, setActiveTab] = useState<"deposit" | "repay">("deposit");
  const [depositAmount, setDepositAmount] = useState("");
  const [receiveAmount, setReceiveAmount] = useState("");
  const [selectedDepositToken, setSelectedDepositToken] = useState<"ETH" | "WBTC">("ETH");
  const [selectedReceiveToken, setSelectedReceiveToken] = useState("fxUSD");
  const [showDepositDropdown, setShowDepositDropdown] = useState(false);
  const [showReceiveDropdown, setShowReceiveDropdown] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [privacyDialogOpen, setPrivacyDialogOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <FX_Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        {/* fxMINT Header */}
        <div className="mb-4">
          <h1 className="text-xl font-bold mb-3 tracking-tight">fxMINT</h1>
          <div className="bg-card border border-border-prominent rounded p-4 text-[10px] text-muted-foreground leading-relaxed">
            <p className="mb-3">
              fxMINT allows you to mint fxUSD directly by depositing collateral (ETH/WBTC) at a 0% annual interest rate and with minimal liquidation risks. Instead of annual interests, we charge a one-time opening and closing fee for your loan. Keep the loan open for as long as you need. <span className="font-semibold text-foreground">Note that a temporary borrowing cost can be applied to the whole collateral in rare circumstances.</span>
            </p>
            <p>
              Read more about{" "}
              <a 
                href="https://fxprotocol.gitbook.io/fx-docs/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#60a5fa] hover:underline"
              >
                fxMINT's mechanism
              </a>{" "}
              to understand how it works.
            </p>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-card border border-border-prominent rounded p-4 mb-4">
          {/* Tabs */}
          <div className="grid grid-cols-2 bg-primary rounded overflow-hidden mb-4">
            <button
              onClick={() => setActiveTab("deposit")}
              className={`py-1.5 text-[11px] transition-all ${
                activeTab === "deposit"
                  ? "bg-background text-foreground font-medium"
                  : "text-muted-foreground"
              }`}
            >
              Deposit & Mint fxUSD
            </button>
            <button
              onClick={() => setActiveTab("repay")}
              className={`py-1.5 text-[11px] transition-all ${
                activeTab === "repay"
                  ? "bg-background text-foreground font-medium"
                  : "text-muted-foreground"
              }`}
            >
              Repay fxUSD & Withdraw
            </button>
          </div>

          {/* Input Section */}
          <div className="space-y-3">
            {activeTab === "deposit" ? (
              <>
                {/* Deposit Token Selector */}
                <div className="bg-background border border-border rounded p-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="relative">
                      <button 
                        onClick={() => setShowDepositDropdown(!showDepositDropdown)}
                        className="flex items-center gap-2 hover:bg-secondary rounded px-2 py-1 transition-colors"
                      >
                        {selectedDepositToken === "ETH" ? (
                          <img src={ethLogo} alt="ETH" className="w-5 h-5 rounded-full" />
                        ) : (
                          <div className="w-5 h-5 bg-gradient-to-br from-[#f7931a] to-[#ff8c00] rounded-full flex items-center justify-center text-white text-[8px] font-bold">₿</div>
                        )}
                        <span className="text-[10px] font-medium">{selectedDepositToken}</span>
                        <ChevronDown className="w-3 h-3 text-muted-foreground" />
                      </button>
                      {showDepositDropdown && (
                        <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded shadow-lg z-50 min-w-[120px]">
                          <button
                            onClick={() => {
                              setSelectedDepositToken("ETH");
                              setShowDepositDropdown(false);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                          >
                            <img src={ethLogo} alt="ETH" className="w-5 h-5 rounded-full" />
                            <span>ETH</span>
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <input
                        type="text"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        placeholder="0.0"
                        className="bg-transparent text-right text-xl font-medium outline-none w-24"
                      />
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-muted-foreground">Available: 0 ETH</span>
                    <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                      MAX
                    </button>
                  </div>
                </div>

                {/* Receive Token Selector */}
                <div className="bg-background border border-border rounded p-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="relative">
                      <button 
                        onClick={() => setShowReceiveDropdown(!showReceiveDropdown)}
                        className="flex items-center gap-2 hover:bg-secondary rounded px-2 py-1 transition-colors"
                      >
                        <img 
                          src={fxusdLogo} 
                          alt={selectedReceiveToken}
                          className="w-5 h-5"
                        />
                        <span className="text-[10px] font-medium">{selectedReceiveToken}</span>
                        <ChevronDown className="w-3 h-3 text-muted-foreground" />
                      </button>
                      {showReceiveDropdown && (
                        <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded shadow-lg z-50 min-w-[120px]">
                          <button
                            onClick={() => {
                              setSelectedReceiveToken("fxUSD");
                              setShowReceiveDropdown(false);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                          >
                            <img src={fxusdLogo} alt="fxUSD" className="w-5 h-5" />
                            <span>fxUSD</span>
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <input
                        type="text"
                        value={receiveAmount}
                        onChange={(e) => setReceiveAmount(e.target.value)}
                        placeholder="0.0"
                        className="bg-transparent text-right text-xl font-medium outline-none w-24"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end items-center text-[10px]">
                    <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                      MAX
                    </button>
                  </div>
                </div>

                {/* Fee Display */}
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-foreground">Fee: 0.3%</span>
                </div>

                {/* Action Button */}
                <div className="flex justify-center">
                  <button 
                    onClick={() => setPrivacyDialogOpen(true)}
                    className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors"
                  >
                    Deposit & Mint
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Repay Content - Same structure but different labels */}
                {/* Repay Token Selector */}
                <div className="bg-background border border-border rounded p-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="relative">
                      <button 
                        onClick={() => setShowDepositDropdown(!showDepositDropdown)}
                        className="flex items-center gap-2 hover:bg-secondary rounded px-2 py-1 transition-colors"
                      >
                        <div className="w-5 h-5 bg-gradient-to-br from-[#627eea] to-[#8c9eff] rounded-full flex items-center justify-center text-white text-[8px] font-bold">
                          {selectedDepositToken === "ETH" ? "Ξ" : "₿"}
                        </div>
                        <span className="text-[10px] font-medium">{selectedDepositToken}</span>
                        <ChevronDown className="w-3 h-3 text-muted-foreground" />
                      </button>
                      {showDepositDropdown && (
                        <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded shadow-lg z-50 min-w-[120px]">
                          <button
                            onClick={() => {
                              setSelectedDepositToken("ETH");
                              setShowDepositDropdown(false);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                          >
                            <div className="w-5 h-5 bg-gradient-to-br from-[#627eea] to-[#8c9eff] rounded-full flex items-center justify-center text-white text-[8px] font-bold">Ξ</div>
                            <span>ETH</span>
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <input
                        type="text"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        placeholder="0.0"
                        className="bg-transparent text-right text-xl font-medium outline-none w-24"
                      />
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-muted-foreground">Available: 0 ETH</span>
                    <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                      MAX
                    </button>
                  </div>
                </div>

                {/* Withdraw Token Selector */}
                <div className="bg-background border border-border rounded p-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="relative">
                      <button 
                        onClick={() => setShowReceiveDropdown(!showReceiveDropdown)}
                        className="flex items-center gap-2 hover:bg-secondary rounded px-2 py-1 transition-colors"
                      >
                        <img 
                          src={fxusdLogo} 
                          alt={selectedReceiveToken}
                          className="w-5 h-5"
                        />
                        <span className="text-[10px] font-medium">{selectedReceiveToken}</span>
                        <ChevronDown className="w-3 h-3 text-muted-foreground" />
                      </button>
                      {showReceiveDropdown && (
                        <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded shadow-lg z-50 min-w-[120px]">
                          <button
                            onClick={() => {
                              setSelectedReceiveToken("fxUSD");
                              setShowReceiveDropdown(false);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                          >
                            <img src={fxusdLogo} alt="fxUSD" className="w-5 h-5" />
                            <span>fxUSD</span>
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <input
                        type="text"
                        value={receiveAmount}
                        onChange={(e) => setReceiveAmount(e.target.value)}
                        placeholder="0.0"
                        className="bg-transparent text-right text-xl font-medium outline-none w-24"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end items-center text-[10px]">
                    <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                      MAX
                    </button>
                  </div>
                </div>

                {/* Fee Display */}
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-foreground">Fee: 0.3%</span>
                </div>

                {/* Action Button */}
                <div className="flex justify-center">
                  <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                    Repay & Withdraw
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Advanced Button - aligned right with deposit/mint box */}
        <div className="flex justify-end mb-4">
          <button 
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors flex items-center gap-2"
          >
            Advanced
            <ChevronDown className={`w-3 h-3 transition-transform ${showAdvanced ? "rotate-180" : ""}`} />
          </button>
        </div>

        {/* Advanced Section - Hidden by default */}
        {showAdvanced && (
          <div className="space-y-4 mb-4">
            {/* Borrow Costs Stats Section - Two Boxes */}
            <div className="grid grid-cols-2 gap-4">
              {/* Left Box - Minimal Borrow Cost */}
              <div className="bg-card border border-border-prominent rounded p-4">
                <h2 className="text-base font-bold mb-4">Minimal Borrow Cost</h2>
                
                {/* Progress Bar */}
                <div className="relative h-3 bg-secondary rounded-full overflow-hidden mb-3">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-500"
                    style={{ width: '15%' }}
                  />
                </div>
                
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  There is still 30 million fxUSD to be sold before potentially triggering a temporary borrowing cost.
                </p>
              </div>
              
              {/* Right Box - Average Borrow Cost */}
              <div className="bg-card border border-border-prominent rounded p-4">
                <h2 className="text-base font-bold mb-4">Average fxUSD Borrow Cost</h2>
                
                <div className="text-3xl font-bold text-foreground mb-2">2%</div>
                
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Average borrowing cost applied over the past year.
                </p>
              </div>
            </div>

            {/* Historical Borrow Cost of fxUSD Section */}
            <HistoricalBorrowCostChart />
          </div>
        )}

        {/* My CDP Position - WBTC */}
        <div className="bg-card border border-border-prominent rounded p-4 mb-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-bold">My CDP Position (WBTC)</h2>
            <button className="px-4 py-1.5 text-[10px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded transition-colors">
              Select
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-background/50 border border-border rounded p-3">
              <h3 className="text-[10px] font-bold text-muted-foreground mb-1 tracking-tight">MINTED</h3>
              <div className="text-base font-bold">0 fxUSD</div>
            </div>
            <div className="bg-background/50 border border-border rounded p-3">
              <h3 className="text-[10px] font-bold text-muted-foreground mb-1 tracking-tight">COLLATERAL</h3>
              <div className="text-base font-bold">1 WBTC</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-background/50 border border-border rounded p-3">
              <h3 className="text-[10px] font-bold text-muted-foreground mb-1 tracking-tight">COLLATERAL RATIO</h3>
              <div className="text-base font-bold">-</div>
            </div>
            <div className="bg-background/50 border border-border rounded p-3">
              <h3 className="text-[10px] font-bold text-muted-foreground mb-1 tracking-tight">LIQUIDATION PRICE</h3>
              <div className="text-base font-bold">-</div>
            </div>
          </div>

          {/* Position Health */}
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-bold">Position Health</h2>
            <span className="text-lg font-bold text-emerald-400">0.00%</span>
          </div>
          <p className="text-[10px] text-muted-foreground mb-3">
            Ratio of the collateral value to the minted value
          </p>
          
          {/* Health Bar */}
          <div className="relative h-2 bg-gradient-to-r from-emerald-500 via-cyan-500 via-blue-500 to-gray-700 rounded-full mb-2">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-foreground"></div>
          </div>
          
          <div className="flex justify-between text-[9px] text-muted-foreground mb-2">
            <span>Conservative</span>
            <span>Moderate</span>
            <span>Aggressive</span>
            <span>Liquidation</span>
          </div>
          
          <div className="text-right text-[9px] text-muted-foreground">
            max. 85%
          </div>
        </div>

        {/* My CDP Position - ETH */}
        <div className="bg-card border border-border-prominent rounded p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-bold">My CDP Position (ETH)</h2>
            <button className="px-4 py-1.5 text-[10px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded transition-colors">
              Select
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-background/50 border border-border rounded p-3">
              <h3 className="text-[10px] font-bold text-muted-foreground mb-1 tracking-tight">MINTED</h3>
              <div className="text-base font-bold">0 fxUSD</div>
            </div>
            <div className="bg-background/50 border border-border rounded p-3">
              <h3 className="text-[10px] font-bold text-muted-foreground mb-1 tracking-tight">COLLATERAL</h3>
              <div className="text-base font-bold">1 ETH</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-background/50 border border-border rounded p-3">
              <h3 className="text-[10px] font-bold text-muted-foreground mb-1 tracking-tight">COLLATERAL RATIO</h3>
              <div className="text-base font-bold">-</div>
            </div>
            <div className="bg-background/50 border border-border rounded p-3">
              <h3 className="text-[10px] font-bold text-muted-foreground mb-1 tracking-tight">LIQUIDATION PRICE</h3>
              <div className="text-base font-bold">-</div>
            </div>
          </div>

          {/* Position Health */}
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-bold">Position Health</h2>
            <span className="text-lg font-bold text-emerald-400">0.00%</span>
          </div>
          <p className="text-[10px] text-muted-foreground mb-3">
            Ratio of the collateral value to the minted value
          </p>
          
          {/* Health Bar */}
          <div className="relative h-2 bg-gradient-to-r from-emerald-500 via-cyan-500 via-blue-500 to-gray-700 rounded-full mb-2">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-foreground"></div>
          </div>
          
          <div className="flex justify-between text-[9px] text-muted-foreground mb-2">
            <span>Conservative</span>
            <span>Moderate</span>
            <span>Aggressive</span>
            <span>Liquidation</span>
          </div>
          
          <div className="text-right text-[9px] text-muted-foreground">
            max. 85%
          </div>
        </div>
      </main>

      <Footer />

      {/* Privacy Pools Dialog */}
      <Dialog open={privacyDialogOpen} onOpenChange={setPrivacyDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">Privacy Pools</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-4">
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Do you want to make your fxUSD transactions private? You can deposit your fxUSD{" "}
              <a 
                href="https://privacypools.com/pools/1/fxusd" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#60a5fa] hover:underline"
              >
                here
              </a>{" "}
              and make your transaction anonymous with our integration of Privacy Pools.
            </p>

            {/* Buttons */}
            <div className="flex justify-center gap-3 pt-2">
              <button 
                onClick={() => setPrivacyDialogOpen(false)}
                className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-border hover:bg-secondary transition-colors"
              >
                Cancel
              </button>
              <button 
                className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors"
              >
                Deposit & Mint
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FX_Mint;
