import { useState, useMemo } from "react";
import FX_Header from "@/components/layout/FX_Header";
import Footer from "@/components/layout/Footer";
import { ChevronDown } from "lucide-react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";

const FX_Leaderboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [timeframe, setTimeframe] = useState("30D");
  const [rowsPerPage, setRowsPerPage] = useState("10");

  const traders = [
    { rank: 1, address: "0x393d...2109", name: null, accountValue: "$2,341,394,288.54", pnl: "$587,383,820.27", roi: "33.49%", volume: "$0.00" },
    { rank: 2, address: "0x41eb...629b", name: null, accountValue: "$177,957.80", pnl: "$87,113,588.70", roi: "233,711.17%", volume: "$31,572.17" },
    { rank: 3, address: "0x77c3...5e45", name: null, accountValue: "$165,996,104.54", pnl: "$46,435,901.47", roi: "17.40%", volume: "$0.00" },
    { rank: 4, address: "0xfdc5...c314", name: null, accountValue: "$139,826,778.19", pnl: "$36,125,474.84", roi: "34.84%", volume: "$0.00" },
    { rank: 5, address: "0xe554...c270", name: null, accountValue: "$35,831,013.01", pnl: "$35,835,649.03", roi: "35,835,649.03%", volume: "$0.00" },
    { rank: 6, address: "0x3401...16e2", name: null, accountValue: "$97,206,208.64", pnl: "$35,780,281.70", roi: "58.25%", volume: "$0.00" },
    { rank: 7, address: "0xa350...015f", name: null, accountValue: "$136,474,419.68", pnl: "$35,740,804.06", roi: "35.48%", volume: "$0.00" },
  ];

  const filteredTraders = useMemo(() => {
    if (!searchTerm.trim()) return traders;
    
    const lowerSearch = searchTerm.toLowerCase().trim();
    return traders.filter(trader => 
      trader.address.toLowerCase().includes(lowerSearch) ||
      (trader.name && trader.name.toLowerCase().includes(lowerSearch))
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen flex flex-col">
      <FX_Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        <h1 className="text-xl font-bold mb-4 tracking-tight">LEADERBOARD</h1>

        {/* Filters */}
        <div className="bg-card border border-border-prominent rounded p-3 mb-4">
          <div className="flex flex-col md:flex-row gap-2">
            <div className="flex-1 relative">
              <svg className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input 
                type="text" 
                placeholder="Search by wallet address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-secondary border border-border rounded text-[10px]"
              />
            </div>
            <Menubar className="border-0 bg-transparent p-0 h-auto">
              <MenubarMenu>
                <MenubarTrigger className="text-[10px] bg-primary text-primary-foreground hover:opacity-90 transition-colors flex items-center gap-1 whitespace-nowrap font-medium border border-border px-3 py-1.5 rounded w-16 justify-between h-auto data-[state=open]:bg-primary">
                  {timeframe}
                  <ChevronDown className="w-3 h-3" />
                </MenubarTrigger>
                <MenubarContent className="bg-card border-border">
                  {["1D", "7D", "30D", "90D", "1Y"].map((period) => (
                    <MenubarItem key={period} asChild>
                      <button
                        onClick={() => setTimeframe(period)}
                        className="w-full text-left text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer"
                      >
                        {period}
                      </button>
                    </MenubarItem>
                  ))}
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="bg-card border border-border-prominent rounded overflow-hidden mb-4">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-secondary">
                <tr>
                  <th className="text-left py-2 px-2 md:px-3 text-[10px] font-medium text-muted-foreground whitespace-nowrap">Rank</th>
                  <th className="text-left py-2 px-2 md:px-3 text-[10px] font-medium text-muted-foreground whitespace-nowrap">Trader</th>
                  <th className="text-left py-2 px-2 md:px-3 text-[10px] font-medium text-muted-foreground whitespace-nowrap">Account Value</th>
                  <th className="text-left py-2 px-2 md:px-3 text-[10px] font-medium text-muted-foreground whitespace-nowrap">PNL (30D) ↓</th>
                  <th className="text-left py-2 px-2 md:px-3 text-[10px] font-medium text-muted-foreground whitespace-nowrap">ROI (30D)</th>
                  <th className="text-left py-2 px-2 md:px-3 text-[10px] font-medium text-muted-foreground whitespace-nowrap">Volume (30D)</th>
                </tr>
              </thead>
              <tbody>
                {filteredTraders.length > 0 ? (
                  filteredTraders.map((trader) => (
                    <tr key={trader.rank} className="border-t border-border hover:bg-secondary/50 transition-colors duration-150">
                    <td className="py-2 px-2 md:px-3 text-[10px] font-semibold whitespace-nowrap">{trader.rank}</td>
                    <td className="py-2 px-2 md:px-3 text-[10px] max-w-[120px] md:max-w-none">
                      {trader.name ? (
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm">👤</span>
                          <span className="truncate">{trader.name}</span>
                        </div>
                      ) : (
                        <span className="font-mono truncate block">{trader.address}</span>
                      )}
                    </td>
                    <td className="py-2 px-2 md:px-3 text-[10px] whitespace-nowrap">{trader.accountValue}</td>
                    <td className="py-2 px-2 md:px-3 text-[10px] positive whitespace-nowrap">{trader.pnl}</td>
                    <td className="py-2 px-2 md:px-3 text-[10px] positive whitespace-nowrap">{trader.roi}</td>
                    <td className="py-2 px-2 md:px-3 text-[10px] text-muted-foreground whitespace-nowrap">{trader.volume}</td>
                  </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[10px] text-muted-foreground">
                      No traders found matching "{searchTerm}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="border-t border-border px-3 py-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[10px]">
              <span className="text-muted-foreground">Rows per page:</span>
              <Menubar className="border-0 bg-transparent p-0 h-auto">
                <MenubarMenu>
                  <MenubarTrigger className="text-[10px] bg-primary text-primary-foreground hover:opacity-90 transition-colors flex items-center gap-1 whitespace-nowrap font-medium border border-border px-2 py-1 rounded h-auto data-[state=open]:bg-primary">
                    {rowsPerPage}
                    <ChevronDown className="w-3 h-3" />
                  </MenubarTrigger>
                  <MenubarContent className="bg-card border-border">
                    {["10", "25", "50", "100"].map((num) => (
                      <MenubarItem key={num} asChild>
                        <button
                          onClick={() => setRowsPerPage(num)}
                          className="w-full text-left text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer"
                        >
                          {num}
                        </button>
                      </MenubarItem>
                    ))}
                  </MenubarContent>
                </MenubarMenu>
              </Menubar>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-muted-foreground">
                1-{Math.min(parseInt(rowsPerPage), filteredTraders.length)} of {filteredTraders.length}
              </span>
              <div className="flex gap-0.5">
                <button className="p-1 hover:bg-primary rounded" disabled>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>
                <button className="p-1 hover:bg-primary rounded">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-card border border-border-prominent rounded p-3 text-[10px] text-muted-foreground">
          <p>
            Excludes accounts with less than 100k USDC account value and less than 10M USDC trading volume. 
            ROI = PNL / max(100, starting account value + maximum net deposits) for the time window.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FX_Leaderboard;