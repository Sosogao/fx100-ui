import { useState } from "react";
import { Link } from "react-router-dom";
import FX_Header from "@/components/layout/FX_Header";
import Footer from "@/components/layout/Footer";

const FX_Staking = () => {
  const [activeTab, setActiveTab] = useState<"stake" | "unstake">("stake");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <FX_Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        <h1 className="text-xl font-bold tracking-tight mb-4">Staking</h1>

        {/* Stake FX100 Module */}
        <div className="bg-card border border-border-prominent rounded p-3">
          <p className="text-[10px] text-muted-foreground mb-4">
            Staked FX100 receives protocol revenue and allows users to participate in FX100 governance.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            <div className="bg-background/50 border border-border-prominent rounded p-3">
              <div className="text-[10px] text-muted-foreground mb-1">My FX100 Staked</div>
              <div className="text-xl font-bold">0 FX100</div>
              <div className="text-[10px] text-muted-foreground">≈ $0</div>
            </div>

            <div className="bg-background/50 border border-border-prominent rounded p-3">
              <div className="text-[10px] text-muted-foreground mb-1">Total FX100 Staked</div>
              <div className="text-xl font-bold">0.0 FX100</div>
              <div className="text-[10px] text-muted-foreground">≈ $0.0</div>
            </div>

            <div className="bg-background/50 border border-border-prominent rounded p-3">
              <div className="text-[10px] text-muted-foreground mb-1">My Voting Power</div>
              <div className="text-xl font-bold">0 FX100</div>
            </div>

            <div className="bg-background/50 border border-border-prominent rounded p-3">
              <div className="text-[10px] text-muted-foreground mb-1">vAPR</div>
              <div className="text-xl font-bold">0.0%</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-2 bg-primary rounded overflow-hidden mb-4">
            <button 
              onClick={() => setActiveTab("stake")}
              className={`py-1.5 text-[11px] transition-all ${
                activeTab === "stake" 
                  ? "bg-background text-foreground font-medium" 
                  : "text-muted-foreground"
              }`}
            >
              Stake
            </button>
            <button 
              onClick={() => setActiveTab("unstake")}
              className={`py-1.5 text-[11px] transition-all ${
                activeTab === "unstake" 
                  ? "bg-background text-foreground font-medium" 
                  : "text-muted-foreground"
              }`}
            >
              Unstake
            </button>
          </div>

          {activeTab === "stake" ? (
            <>
              {/* Note */}
              <div className="mb-4">
                <p className="text-[10px] text-muted-foreground">
                  <span className="font-semibold">Note:</span> Unstaking FX100 involves a two-step process and includes a 14-day cool-off period. Please refer to the &apos;Unstake&apos; tab for more details.
                </p>
              </div>

              {/* Staking Interface */}
              <div className="grid lg:grid-cols-2 gap-4">
                {/* Left: Stake Form */}
                <div>
                  <h3 className="text-sm font-bold tracking-tight mb-2">Stake FX100</h3>
                  <div className="text-[10px] text-muted-foreground mb-2">Available: 0 FX100</div>
                  
                  <div className="relative mb-2">
                    <input
                      type="text"
                      placeholder="Enter an amount"
                      className="w-full bg-background border border-border rounded px-3 py-2 text-foreground text-[10px] pr-16"
                    />
                    <button className="absolute right-1.5 top-1/2 -translate-y-1/2 h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                      Max
                    </button>
                  </div>

                   <div className="flex gap-1.5">
                     <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors">
                        Approve
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors">
                       Stake
                     </button>
                   </div>
                </div>

                {/* Right: Position Details */}
                <div>
                  <h3 className="text-sm font-bold tracking-tight mb-2">Position Details</h3>
                  
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-muted-foreground">Staked FX100:</span>
                      <span className="text-[10px] font-medium">0 FX100</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-muted-foreground">Voting Power:</span>
                      <span className="text-[10px] font-medium">0 FX100</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Unstake Info */}
              <div className="mb-4">
                <p className="text-[10px] text-muted-foreground mb-2">
                  To unstake your FX100, follow this two-step process:
                </p>
                <ol className="list-decimal list-inside space-y-1 text-[10px] text-muted-foreground mb-2">
                  <li>Initiate a cool-off request (14-day waiting period)</li>
                  <li>Complete the withdrawal after the cool-off period ends</li>
                </ol>
                <p className="text-[10px] text-muted-foreground">
                  <span className="font-semibold">Important:</span> During the cool-off period, your FX100 will not accrue rewards or contribute to voting power.
                </p>
              </div>

              {/* Unstaking Interface */}
              <div className="grid lg:grid-cols-2 gap-4">
                {/* Left: Unstake Form */}
                <div>
                  <h3 className="text-sm font-bold tracking-tight mb-2">Request FX100 Cool-Off</h3>
                  <div className="text-[10px] text-muted-foreground mb-2">Available: 0 Staked FX100</div>
                  
                  <div className="relative mb-2">
                    <input
                      type="text"
                      placeholder="Enter an amount"
                      className="w-full bg-background border border-border rounded px-3 py-2 text-foreground text-[10px] pr-16"
                    />
                    <button className="absolute right-1.5 top-1/2 -translate-y-1/2 h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                      Max
                    </button>
                  </div>

                   <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors">
                     Request Cool-Off
                   </button>
                </div>

                {/* Right: Position Details */}
                <div>
                  <h3 className="text-sm font-bold tracking-tight mb-2">Position Details</h3>
                  
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-muted-foreground">Staked FX100:</span>
                      <span className="text-[10px] font-medium">0 FX100</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-muted-foreground">Voting Power:</span>
                      <span className="text-[10px] font-medium">0 FX100</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default FX_Staking;
