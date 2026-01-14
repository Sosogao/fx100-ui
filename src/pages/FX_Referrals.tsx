import { useState } from "react";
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

const FX_Referrals = () => {
  const [rowsPerPage, setRowsPerPage] = useState("10");

  return (
    <div className="min-h-screen flex flex-col">
      <FX_Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        {/* Header Section */}
        <div className="mb-4">
          <h1 className="text-xl font-bold tracking-tight">REFERRALS</h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          <div className="bg-card border border-border-prominent rounded p-3">
            <h3 className="text-[10px] text-muted-foreground mb-1">Traders Referred</h3>
            <div className="text-xl font-bold">0</div>
          </div>

          <div className="bg-card border border-border-prominent rounded p-3">
            <h3 className="text-[10px] text-muted-foreground mb-1">Rewards Earned</h3>
            <div className="text-xl font-bold">$0.00</div>
          </div>

          <div className="bg-card border border-border-prominent rounded p-3">
            <h3 className="text-[10px] text-muted-foreground mb-1">Claimable Rewards</h3>
            <div className="text-xl font-bold">$0.00</div>
          </div>
        </div>

        {/* Referrals Table Section */}
        <div className="bg-card border border-border-prominent rounded mb-4">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary">
                <tr>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Address</th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Date Joined</th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Total Volume ↓</th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Fees Paid</th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Your Rewards</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={5} className="py-8 text-center text-muted-foreground text-[10px]">
                    No referrals yet
                  </td>
                </tr>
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
                    {["10", "20", "50"].map((num) => (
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
              <span className="text-[10px] text-muted-foreground">1-0 of 0</span>
              <div className="flex gap-0.5">
                <button className="p-1 hover:bg-primary rounded" disabled>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>
                <button className="p-1 hover:bg-primary rounded" disabled>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* How Referrals Work Section */}
        <div className="bg-card border border-border-prominent rounded p-3 mb-4">
          <h2 className="text-sm font-bold mb-3 tracking-tight">HOW REFERRALS WORK</h2>
          
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <h3 className="text-[11px] font-semibold mb-2">For Referrers</h3>
              <ul className="space-y-1.5 text-[10px]">
                <li className="flex items-start gap-1.5">
                  <span className="text-chart-positive mt-0.5">•</span>
                  <span>Create a unique referral code</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-chart-positive mt-0.5">•</span>
                  <span>Share your code with potential traders</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-chart-positive mt-0.5">•</span>
                  <span>Earn rewards from their trading fees</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-chart-positive mt-0.5">•</span>
                  <span>Track performance in real-time</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-[11px] font-semibold mb-2">For Referred Traders</h3>
              <ul className="space-y-1.5 text-[10px]">
                <li className="flex items-start gap-1.5">
                  <span className="text-chart-positive mt-0.5">•</span>
                  <span>Enter a referral code when signing up</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-chart-positive mt-0.5">•</span>
                  <span>Get reduced trading fees</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-chart-positive mt-0.5">•</span>
                  <span>Access to exclusive features</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-chart-positive mt-0.5">•</span>
                  <span>Support the community</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1.5 mt-4">
            <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors">
              Enter Code
            </button>
            <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors">
              Create Code
            </button>
            <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors">
              Claim Rewards
            </button>
          </div>
        </div>

        {/* Reward Structure Section */}
        <div className="bg-card border border-border-prominent rounded p-3">
          <h2 className="text-sm font-bold mb-3 tracking-tight">REWARD STRUCTURE</h2>
          
          <div className="grid md:grid-cols-3 gap-3">
            <div className="bg-secondary/50 border border-border rounded p-2.5">
              <h4 className="text-[10px] text-muted-foreground mb-1">Referrer Reward:</h4>
              <div className="text-base font-bold text-foreground">10% of fees</div>
            </div>
            
            <div className="bg-secondary/50 border border-border rounded p-2.5">
              <h4 className="text-[10px] text-muted-foreground mb-1">Referee Discount:</h4>
              <div className="text-base font-bold text-foreground">5% fee reduction</div>
            </div>
            
            <div className="bg-secondary/50 border border-border rounded p-2.5">
              <h4 className="text-[10px] text-muted-foreground mb-1">Minimum Volume:</h4>
              <div className="text-base font-bold">$1,000 fxUSD</div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FX_Referrals;