import { useState } from "react";
import FX_Header from "@/components/layout/FX_Header";
import Footer from "@/components/layout/Footer";

const FX_Portfolio = () => {
  const [activeTab, setActiveTab] = useState("balances");

  const tabs = [
    { id: "balances", label: "Balances" },
    { id: "positions", label: "Positions" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <FX_Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        <div className="mb-4">
          <h1 className="text-xl font-bold tracking-tight">PORTFOLIO</h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="text-[10px] text-muted-foreground mb-1">14 Day Volume</div>
            <div className="text-xl font-bold">$0</div>
          </div>

          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="text-[10px] text-muted-foreground mb-1">Account Value</div>
            <div className="text-xl font-bold">$0</div>
          </div>

          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="text-[10px] text-muted-foreground mb-2">PNL Chart</div>
            <svg width="100%" height="80" viewBox="0 0 300 80" className="text-chart-positive">
              <path
                d="M30,40 C50,25 70,55 90,40 S120,15 160,40 S200,60 230,35 S260,20 280,35"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Balances Section */}
        <div className="bg-card border border-border-prominent rounded">
          <div className="border-b border-border overflow-x-auto">
            <div className="flex min-w-max">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 text-[10px] whitespace-nowrap transition-colors font-medium ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3">
            {activeTab === "balances" ? (
              <div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-secondary">
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Coin</th>
                        <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Total Balance</th>
                        <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Available Balance</th>
                        <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">USDC Value</th>
                        <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">PNL (ROE %)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-border hover:bg-secondary/50">
                        <td className="py-2 px-3 font-semibold text-[10px]">BTC</td>
                        <td className="py-2 px-3 text-[10px]">0.00000000 BTC</td>
                        <td className="py-2 px-3 text-[10px]">0.00000000 BTC</td>
                        <td className="py-2 px-3 text-[10px]">$0.00</td>
                        <td className="py-2 px-3 text-[10px]">-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground text-[10px]">
                No {tabs.find(t => t.id === activeTab)?.label.toLowerCase()}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FX_Portfolio;