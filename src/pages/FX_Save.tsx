import { useState } from "react";
import FX_Header from "@/components/layout/FX_Header";
import Footer from "@/components/layout/Footer";
import { ChevronDown, Info } from "lucide-react";
import usdcLogo from "@/assets/usdc.webp";
import fxusdLogo from "@/assets/fxusd.webp";

const FX_Save = () => {
  const [activeTab, setActiveTab] = useState<"deposit" | "withdraw">("deposit");
  const [unlimitedApprove, setUnlimitedApprove] = useState(true);
  const [depositAmount, setDepositAmount] = useState("");
  const [selectedToken, setSelectedToken] = useState<"USDC" | "fxUSD" | "fxUSD Stability Pool">("USDC");
  const [showTokenDropdown, setShowTokenDropdown] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <FX_Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        {/* fxSAVE Header */}
        <div className="mb-4">
          <h1 className="text-xl font-bold mb-3 tracking-tight">fxSAVE</h1>
          <p className="text-[10px] text-muted-foreground leading-relaxed mb-4">
            fxSAVE is a high yield Auto-compounding Delta Neutral Stablecoin Vault.
            The underlying strategy is the fxUSD/USDC stability pool, compounding
            xPOSITION commissions and reserve's yield into more stablecoins
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-card border border-border-prominent rounded p-4 mb-4">
          {/* Stats Section */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <h2 className="text-[10px] font-bold text-foreground mb-1 tracking-tight">TOTAL BALANCE</h2>
              <div className="text-lg md:text-2xl font-bold">$98,979,956.32</div>
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                <h2 className="text-[10px] font-bold text-foreground tracking-tight">APY</h2>
                <button 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  title="Annual Percentage Yield from stability pool and reserve yields"
                >
                  <Info className="w-3 h-3" />
                </button>
              </div>
              <div className="text-lg md:text-2xl font-bold">9.62%</div>
            </div>
          </div>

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
              Deposit
            </button>
            <button
              onClick={() => setActiveTab("withdraw")}
              className={`py-1.5 text-[11px] transition-all ${
                activeTab === "withdraw"
                  ? "bg-background text-foreground font-medium"
                  : "text-muted-foreground"
              }`}
            >
              Withdraw
            </button>
          </div>

          {/* Input Section */}
          <div className="space-y-3">
            {activeTab === "deposit" ? (
              <>
                {/* Deposit Content */}
                {/* Token Selector */}
                <div className="bg-background border border-border rounded p-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="relative">
                      <button 
                        onClick={() => setShowTokenDropdown(!showTokenDropdown)}
                        className="flex items-center gap-2 hover:bg-secondary rounded px-2 py-1 transition-colors"
                      >
                        <img 
                          src={selectedToken === "USDC" ? usdcLogo : fxusdLogo} 
                          alt={selectedToken}
                          className="w-5 h-5"
                        />
                        <span className="text-[10px] font-medium">{selectedToken}</span>
                        <ChevronDown className="w-3 h-3 text-muted-foreground" />
                      </button>
                      {showTokenDropdown && (
                        <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded shadow-lg z-50 min-w-[180px]">
                          <button
                            onClick={() => {
                              setSelectedToken("USDC");
                              setShowTokenDropdown(false);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                          >
                            <img src={usdcLogo} alt="USDC" className="w-5 h-5" />
                            <span>USDC</span>
                          </button>
                          <button
                            onClick={() => {
                              setSelectedToken("fxUSD");
                              setShowTokenDropdown(false);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                          >
                            <img src={fxusdLogo} alt="fxUSD" className="w-5 h-5" />
                            <span>fxUSD</span>
                          </button>
                          <button
                            onClick={() => {
                              setSelectedToken("fxUSD Stability Pool");
                              setShowTokenDropdown(false);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                          >
                            <img src={fxusdLogo} alt="fxUSD Stability Pool" className="w-5 h-5" />
                            <span>fxUSD Stability Pool</span>
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <input
                        type="text"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        placeholder="0"
                        className="bg-transparent text-right text-xl font-medium outline-none w-24"
                      />
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-muted-foreground">Balance: -</span>
                    <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                      Max
                    </button>
                  </div>
                </div>

                {/* Min Receive */}
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-foreground">Min Receive:</span>
                  <span className="text-[#60a5fa]">- fxSAVE</span>
                </div>

                {/* Unlimited Approve */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-medium">Unlimited Approve</span>
                  <button
                    onClick={() => setUnlimitedApprove(!unlimitedApprove)}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                      unlimitedApprove ? 'bg-[#60a5fa]' : 'bg-[#6b7280]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${
                        unlimitedApprove ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Action Button */}
                <div className="flex justify-center">
                  <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                    Approve & Deposit
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Withdraw Content */}
                {/* Token Selector */}
                <div className="bg-background border border-border rounded p-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="relative">
                      <button 
                        onClick={() => setShowTokenDropdown(!showTokenDropdown)}
                        className="flex items-center gap-2 hover:bg-secondary rounded px-2 py-1 transition-colors"
                      >
                        <img 
                          src={selectedToken === "USDC" ? usdcLogo : fxusdLogo} 
                          alt={selectedToken}
                          className="w-5 h-5"
                        />
                        <span className="text-[10px] font-medium">{selectedToken}</span>
                        <ChevronDown className="w-3 h-3 text-muted-foreground" />
                      </button>
                      {showTokenDropdown && (
                        <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded shadow-lg z-50 min-w-[180px]">
                          <button
                            onClick={() => {
                              setSelectedToken("USDC");
                              setShowTokenDropdown(false);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                          >
                            <img src={usdcLogo} alt="USDC" className="w-5 h-5" />
                            <span>USDC</span>
                          </button>
                          <button
                            onClick={() => {
                              setSelectedToken("fxUSD");
                              setShowTokenDropdown(false);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                          >
                            <img src={fxusdLogo} alt="fxUSD" className="w-5 h-5" />
                            <span>fxUSD</span>
                          </button>
                          <button
                            onClick={() => {
                              setSelectedToken("fxUSD Stability Pool");
                              setShowTokenDropdown(false);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                          >
                            <img src={fxusdLogo} alt="fxUSD Stability Pool" className="w-5 h-5" />
                            <span>fxUSD Stability Pool</span>
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <input
                        type="text"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        placeholder="0"
                        className="bg-transparent text-right text-xl font-medium outline-none w-24"
                      />
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-muted-foreground">Balance: -</span>
                    <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                      Max
                    </button>
                  </div>
                </div>

                {/* Min Receive */}
                <div className="flex justify-between items-center text-[10px]">
                  <div className="flex items-center gap-1">
                    <span className="text-foreground">Min Receive:</span>
                    <span className="text-[#60a5fa]">- USDC</span>
                  </div>
                  <button 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    title="Minimum amount you will receive"
                  >
                    <Info className="w-3 h-3" />
                  </button>
                </div>

                {/* Instant Withdrawal Fee */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-medium">Charge me a 1% fee to receive funds immediately</span>
                  <button
                    onClick={() => setUnlimitedApprove(!unlimitedApprove)}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                      unlimitedApprove ? 'bg-[#60a5fa]' : 'bg-[#6b7280]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${
                        unlimitedApprove ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Withdraw Button */}
                <div className="flex justify-center">
                  <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                    Withdraw
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="bg-card border border-border-prominent rounded p-4 mb-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-[10px] font-bold text-foreground mb-1 tracking-tight">TOTAL DEPOSITED</h3>
              <div className="text-lg font-bold">-</div>
            </div>
            <div>
              <h3 className="text-[10px] font-bold text-foreground mb-1 tracking-tight">INDEX</h3>
              <div className="text-lg font-bold">1.0608</div>
            </div>
          </div>
        </div>

        {/* User Stats */}
        <div className="bg-card border border-border-prominent rounded p-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-[10px] font-bold text-foreground mb-1 tracking-tight">YOUR $ VALUE</h3>
              <div className="text-lg font-bold">$2.53K</div>
            </div>
            <div>
              <h3 className="text-[10px] font-bold text-foreground mb-1 tracking-tight">YIELD EARNED</h3>
              <div className="text-lg font-bold text-[#4ade80]">$14.55</div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FX_Save;
