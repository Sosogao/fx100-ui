import { useState } from "react";
import FX_Header from "@/components/layout/FX_Header";
import Footer from "@/components/layout/Footer";
import { Info, Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import fxusdLogo from "@/assets/fxusd.webp";

const FX_Lock = () => {
  const [activeTab, setActiveTab] = useState("delegation");
  const [delegationDialogOpen, setDelegationDialogOpen] = useState(false);
  const [delegationAddress, setDelegationAddress] = useState("");
  const [delegationAmount, setDelegationAmount] = useState("");
  const [delegationDate, setDelegationDate] = useState<Date>();
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [shareAddress, setShareAddress] = useState("");
  const [selectedPool, setSelectedPool] = useState("ETH+FXN Curve Pool");
  const [showPoolDropdown, setShowPoolDropdown] = useState(false);

  const poolOptions = [
    "ETH+FXN Curve Pool",
    "USDC+fxUSD Curve Pool",
    "FXN+cvxFXN Curve Pool",
    "FXN+sdFXN Curve Pool",
    "GHO+fxUSD Curve Pool",
    "USDN+fxUSD Curve Pool",
    "msUSD+fxUSD Curve Pool",
    "DeFi Stable Avengers Curve Pool",
    "DOLA+fxSAVE Curve Pool"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <FX_Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        {/* Header Section */}
        <div className="mb-4">
          <h1 className="text-xl font-bold tracking-tight">FXN LOCKER</h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div className="bg-card border border-border-prominent rounded p-3">
            <h3 className="text-[10px] text-muted-foreground mb-1">APR</h3>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold">36.96%</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="w-3.5 h-3.5 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <div className="text-[10px] space-y-1">
                      <p>APR : 36.96%</p>
                      <p>wstETH : 11.43%</p>
                      <p>Vote Incentives : 25.53%</p>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>

          <div className="bg-card border border-border-prominent rounded p-3">
            <h3 className="text-[10px] text-muted-foreground mb-1">FXN Locked</h3>
            <div className="text-xl font-bold">276,357.15</div>
            <p className="text-[9px] text-muted-foreground mt-0.5">67.11% of FXN Circulating Supply</p>
          </div>

          <div className="bg-card border border-border-prominent rounded p-3">
            <h3 className="text-[10px] text-muted-foreground mb-1">Total veFXN</h3>
            <div className="text-xl font-bold">236,729.53</div>
            <p className="text-[9px] text-muted-foreground mt-0.5">3.43 Years Average Lock</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-4">
          {/* Total veFXN Revenue */}
          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold tracking-tight">TOTAL veFXN REVENUE</h2>
            </div>
            
            <div className="space-y-2.5">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-muted-foreground">Cumulative This Week</span>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="w-3 h-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="text-[10px]">Revenue accumulated this week</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <span className="text-sm font-bold">4.05 wstETH</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Previous Week</span>
                <span className="text-sm font-bold">3.78 wstETH</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Accumulate Till</span>
                <span className="text-sm font-bold">Nov 5, 2025 6:59 PM</span>
              </div>
            </div>
          </div>

          {/* Lock FXN */}
          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold tracking-tight">LOCK FXN</h2>
              <a href="#" className="text-[10px] font-bold underline hover:text-primary transition-colors">
                MAX APR CALC
              </a>
            </div>
            
            <div className="space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Your Locked</span>
                <span className="text-sm font-bold">- FXN</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Your Share</span>
                <span className="text-sm font-bold">- veFXN</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Locked to</span>
                <span className="text-sm font-bold">-</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">wstETH Rewards</span>
                <span className="text-sm font-bold">- wstETH</span>
              </div>

              <div className="flex justify-center mt-2">
                <button className="w-[20%] min-w-[120px] py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                  Create Lock
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* veFXN Voting Power Chart */}
        <div className="bg-card border border-border-prominent rounded p-3 mb-4">
          <h2 className="text-sm font-bold mb-3 tracking-tight">veFXN VOTING POWER</h2>
          
          <div className="bg-background rounded p-3">
            <svg width="100%" height="200" viewBox="0 0 300 200" className="text-chart-positive">
              <path
                d="M10,150 L40,140 L70,110 L100,120 L130,80 L160,90 L190,60 L220,70 L250,40 L280,50"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="text-center mt-2">
              <div className="text-[9px] text-muted-foreground">Nov 5, 2025 → Jul 11, 2028</div>
            </div>
          </div>
        </div>

        {/* Delegation Section */}
        <div className="bg-card border border-border-prominent rounded p-3">
          {/* Tabs */}
          <div className="grid grid-cols-2 bg-primary rounded overflow-hidden mb-4">
            <button
              onClick={() => setActiveTab("delegation")}
              className={`py-1.5 text-[11px] transition-all ${
                activeTab === "delegation"
                  ? "bg-background text-foreground font-medium"
                  : "text-muted-foreground"
              }`}
            >
              Delegation
            </button>
            <button
              onClick={() => setActiveTab("share")}
              className={`py-1.5 text-[11px] transition-all ${
                activeTab === "share"
                  ? "bg-background text-foreground font-medium"
                  : "text-muted-foreground"
              }`}
            >
              Share
            </button>
          </div>

          {activeTab === "delegation" && (
            <div>
              <div className="mb-3">
                <button 
                  onClick={() => setDelegationDialogOpen(true)}
                  className="text-[10px] text-foreground hover:underline font-medium"
                >
                  + New Delegation
                </button>
              </div>

              <p className="text-[10px] text-muted-foreground mb-3">
                These addresses are delegated to use your veFXN.
              </p>

              <div className="bg-secondary/50 border border-border rounded">
                <div className="flex items-center justify-between p-2 border-b border-border">
                  <span className="text-[10px] font-medium text-muted-foreground">Address</span>
                  <span className="text-[10px] font-medium text-muted-foreground">Duration</span>
                </div>
                <div className="p-8 text-center">
                  <p className="text-[10px] text-muted-foreground">No Data</p>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-[10px] text-muted-foreground">User received: -</p>
              </div>
            </div>
          )}

          {activeTab === "share" && (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <button 
                  onClick={() => setShareDialogOpen(true)}
                  className="text-[10px] text-foreground hover:underline font-medium"
                >
                  + New Share
                </button>
                <a href="#" className="text-[10px] text-foreground hover:underline font-medium">
                  Check My Share
                </a>
              </div>

              <p className="text-[10px] text-muted-foreground mb-3">
                These addresses can share your veFXN boosting.
              </p>

              <div className="bg-secondary/50 border border-border rounded">
                <div className="flex items-center justify-between p-2 border-b border-border">
                  <span className="text-[10px] font-medium text-muted-foreground">Share From</span>
                  <span className="text-[10px] font-medium text-muted-foreground">Gauge Name</span>
                </div>
                <div className="p-8 text-center">
                  <p className="text-[10px] text-muted-foreground">No Data</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />

      {/* Delegation Dialog */}
      <Dialog open={delegationDialogOpen} onOpenChange={setDelegationDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">Delegate your veFXN</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            <p className="text-[10px] text-muted-foreground">
              The delegated address will obtain the right to use your veFXN.
            </p>

            {/* Delegation Address Input */}
            <div>
              <label className="text-[10px] text-muted-foreground mb-1.5 block">
                Delegation to Address
              </label>
              <input
                type="text"
                value={delegationAddress}
                onChange={(e) => setDelegationAddress(e.target.value)}
                placeholder="Enter address"
                className="w-full bg-card border border-border rounded p-2.5 text-sm outline-none focus:border-[#60a5fa] transition-colors"
              />
            </div>

            {/* Delegation Amount */}
            <div>
              <label className="text-[10px] text-muted-foreground mb-1.5 block">
                Delegation Amount
              </label>
              <div className="bg-card border border-border rounded p-2.5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <img src={fxusdLogo} alt="veFXN" className="w-5 h-5 rounded-full" />
                    <span className="text-[10px] font-medium">veFXN</span>
                  </div>
                  <input
                    type="text"
                    value={delegationAmount}
                    onChange={(e) => setDelegationAmount(e.target.value)}
                    placeholder="0"
                    className="bg-transparent text-right text-xl font-medium outline-none w-20"
                  />
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-muted-foreground">Balance: -</span>
                  <button className="text-[#60a5fa] hover:underline font-medium">
                    MAX
                  </button>
                </div>
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="text-[10px] text-muted-foreground mb-1.5 block">
                Duration
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    className={cn(
                      "w-full bg-card border border-border rounded p-2.5 text-left flex items-center justify-between transition-colors hover:border-[#60a5fa] text-sm",
                      !delegationDate && "text-muted-foreground"
                    )}
                  >
                    {delegationDate ? format(delegationDate, "yyyy-MM-dd") : "2025-11-05"}
                    <CalendarIcon className="h-4 w-4 opacity-50" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={delegationDate}
                    onSelect={setDelegationDate}
                    initialFocus
                    className={cn("p-3 pointer-events-auto")}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Notice */}
            <p className="text-[10px] text-muted-foreground">
              After you have delegated your veFXN, you can cancel it anytime. It will take effect on the next epoch.
            </p>

            {/* Submit Button */}
            <div className="flex justify-center pt-2">
              <button className="w-[60%] min-w-[140px] py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Delegate
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Share Dialog */}
      <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">Share your veFXN</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            <p className="text-[10px] text-muted-foreground">
              The address you input here will share your veFXN boosting power.
            </p>

            {/* Share to Address Input */}
            <div>
              <label className="text-[10px] text-muted-foreground mb-1.5 block">
                Share to Address
              </label>
              <input
                type="text"
                value={shareAddress}
                onChange={(e) => setShareAddress(e.target.value)}
                placeholder="Enter address"
                className="w-full bg-card border border-border rounded p-2.5 text-sm outline-none focus:border-[#60a5fa] transition-colors"
              />
            </div>

            {/* Pool Dropdown */}
            <div>
              <label className="text-[10px] text-muted-foreground mb-1.5 block">
                Pool
              </label>
              <div className="relative">
                <button
                  onClick={() => setShowPoolDropdown(!showPoolDropdown)}
                  className="w-full bg-card border border-border rounded p-2.5 text-left flex items-center justify-between transition-colors hover:border-[#60a5fa] text-sm"
                >
                  <span>{selectedPool}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {showPoolDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded shadow-lg z-50 max-h-64 overflow-y-auto">
                    {poolOptions.map((pool) => (
                      <button
                        key={pool}
                        onClick={() => {
                          setSelectedPool(pool);
                          setShowPoolDropdown(false);
                        }}
                        className="w-full text-left px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                      >
                        {pool}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Note */}
            <div className="bg-card border border-border rounded p-2.5">
              <h4 className="text-[10px] font-medium mb-1">Note</h4>
              <p className="text-[10px] text-muted-foreground">
                After you have shared your address, you can cancel it anytime. It will take effect on the next epoch.
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-2">
              <button className="w-[60%] min-w-[140px] py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Share your veFXN
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FX_Lock;
