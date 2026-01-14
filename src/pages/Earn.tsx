import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronDown } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Earn = () => {
  const juniorDescription = (
    <div className="border border-border rounded p-2">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="details" className="border-0">
          <AccordionTrigger className="text-[10px] py-1 hover:no-underline">
            <span className="font-medium">Detailed Terms About This Tranche</span>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2 text-[10px] leading-relaxed pt-2">
              <li><span className="font-bold text-xs">First Loss Position:</span> This tranche absorbs 100% of trader P&L impact which provides downside protection for senior tranche holders.</li>
              <li><span className="font-bold text-xs">Higher Risk Profile:</span> Capital in this tranche is at risk before senior tranche holders experience any losses.</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );

  const seniorDescription = (
    <div className="border border-border rounded p-2">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="details" className="border-0">
          <AccordionTrigger className="text-[10px] py-1 hover:no-underline">
            <span className="font-medium">Detailed Terms About This Tranche</span>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2 text-[10px] leading-relaxed pt-2">
              <li><span className="font-bold text-xs">Protected Position:</span> Senior tranche depositors are protected from traders losses until the junior tranche is fully depleted to zero.</li>
              <li><span className="font-bold text-xs">Yield Generation:</span> Depositors in this tranche earn a portion of fxSAVE's APY in addition to market making returns.</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );

  const juniorTranche = [
    { name: juniorDescription, apr: "6.51%", tvl: "$504,338,983.38", deposit: "$0.00", age: 867, pnl: "+12.34%", positive: true },
  ];

  const seniorTranche = [
    { name: seniorDescription, apr: "424.28%", tvl: "$8,975,268.62", deposit: "$0.00", age: 18, pnl: "+45.67%", positive: true },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        <h1 className="text-xl font-bold mb-4 tracking-tight">EARN</h1>

        {/* Junior Tranche */}
        <div className="mb-4">
          <h2 className="text-sm font-bold mb-3 tracking-tight">JUNIOR TRANCHE</h2>
          <div className="bg-card border border-border-prominent rounded overflow-hidden">
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary">
                  <tr>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[40%]">Description</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[15%]">Action</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[8%]">APR</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[10%]">TVL</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[10%]">Your Deposit</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[7%]">Age (days)</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[10%]">PnL</th>
                  </tr>
                </thead>
                <tbody>
                  {juniorTranche.map((vault, idx) => (
                    <tr key={idx} className="border-t border-border hover:bg-secondary/50">
                      <td className="py-2 px-3 text-[10px]">{vault.name}</td>
                       <td className="py-2 px-3">
                         <div className="flex gap-1.5">
                            <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                              Deposit
                            </button>
                            <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                              Withdraw
                            </button>
                            <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                             Claim
                           </button>
                         </div>
                       </td>
                      <td className={`py-2 px-3 text-[10px] ${vault.positive ? 'positive' : 'negative'}`}>{vault.apr}</td>
                      <td className="py-2 px-3 text-[10px]">{vault.tvl}</td>
                      <td className="py-2 px-3 text-[10px]">{vault.deposit}</td>
                      <td className="py-2 px-3 text-[10px]">{vault.age}</td>
                      <td className={`py-2 px-3 text-[10px] font-medium ${vault.positive ? 'positive' : 'negative'}`}>{vault.pnl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked View */}
            <div className="md:hidden">
              {juniorTranche.map((vault, idx) => (
                <div key={idx} className="p-3 border-t border-border first:border-t-0">
                  <div className="space-y-2">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-muted-foreground mb-2">Description</span>
                      <div className="text-[10px]">{vault.name}</div>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-muted-foreground">APR</span>
                      <span className={`text-[10px] font-medium ${vault.positive ? 'positive' : 'negative'}`}>{vault.apr}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-muted-foreground">TVL</span>
                      <span className="text-[10px] font-medium">{vault.tvl}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-muted-foreground">Your Deposit</span>
                      <span className="text-[10px] font-medium">{vault.deposit}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-muted-foreground">Age (days)</span>
                      <span className="text-[10px] font-medium">{vault.age}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-muted-foreground">PnL</span>
                      <span className={`text-[10px] font-medium ${vault.positive ? 'positive' : 'negative'}`}>{vault.pnl}</span>
                    </div>
                     <div>
                       <span className="text-[9px] text-muted-foreground block mb-2">Action</span>
                         <div className="flex gap-1.5">
                          <button className="h-8 px-3 text-[9px] flex-1 bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                             Deposit
                           </button>
                           <button className="h-8 px-3 text-[9px] flex-1 bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                             Withdraw
                           </button>
                           <button className="h-8 px-3 text-[9px] flex-1 bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                            Claim
                          </button>
                        </div>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Senior Tranche */}
        <div className="mb-4">
          <h2 className="text-sm font-bold mb-3 tracking-tight">SENIOR TRANCHE</h2>
          <div className="bg-card border border-border-prominent rounded overflow-hidden">
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary">
                  <tr>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[40%]">Description</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[15%]">Action</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[8%]">APR</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[10%]">TVL</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[10%]">Your Deposit</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[7%]">Age (days)</th>
                    <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground w-[10%]">PnL</th>
                  </tr>
                </thead>
                <tbody>
                  {seniorTranche.map((vault, idx) => (
                    <tr key={idx} className="border-t border-border hover:bg-secondary/50">
                      <td className="py-2 px-3 text-[10px]">{vault.name}</td>
                       <td className="py-2 px-3">
                          <div className="flex gap-1.5">
                            <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                              Deposit
                            </button>
                            <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                              Withdraw
                            </button>
                            <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                             Claim
                           </button>
                         </div>
                        </td>
                      <td className={`py-2 px-3 text-[10px] ${vault.positive ? 'positive' : 'negative'}`}>{vault.apr}</td>
                      <td className="py-2 px-3 text-[10px]">{vault.tvl}</td>
                      <td className="py-2 px-3 text-[10px]">{vault.deposit}</td>
                      <td className="py-2 px-3 text-[10px]">{vault.age}</td>
                      <td className={`py-2 px-3 text-[10px] font-medium ${vault.positive ? 'positive' : 'negative'}`}>{vault.pnl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked View */}
            <div className="md:hidden">
              {seniorTranche.map((vault, idx) => (
                <div key={idx} className="p-3 border-t border-border first:border-t-0">
                  <div className="space-y-2">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-muted-foreground mb-2">Description</span>
                      <div className="text-[10px]">{vault.name}</div>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-muted-foreground">APR</span>
                      <span className={`text-[10px] font-medium ${vault.positive ? 'positive' : 'negative'}`}>{vault.apr}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-muted-foreground">TVL</span>
                      <span className="text-[10px] font-medium">{vault.tvl}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-muted-foreground">Your Deposit</span>
                      <span className="text-[10px] font-medium">{vault.deposit}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-muted-foreground">Age (days)</span>
                      <span className="text-[10px] font-medium">{vault.age}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-muted-foreground">PnL</span>
                      <span className={`text-[10px] font-medium ${vault.positive ? 'positive' : 'negative'}`}>{vault.pnl}</span>
                    </div>
                     <div>
                       <span className="text-[9px] text-muted-foreground block mb-2">Action</span>
                         <div className="flex gap-1.5">
                          <button className="h-8 px-3 text-[9px] flex-1 bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                             Deposit
                           </button>
                           <button className="h-8 px-3 text-[9px] flex-1 bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                             Withdraw
                           </button>
                           <button className="h-8 px-3 text-[9px] flex-1 bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded font-semibold transition-colors">
                            Claim
                          </button>
                        </div>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Terms that apply to both tranches */}
        <div className="mb-4">
          <div className="bg-secondary/30 border border-border rounded p-4">
            <h2 className="text-sm font-bold mb-3 tracking-tight">TERMS THAT APPLY TO BOTH TRANCHES</h2>
            <ul className="space-y-3 text-[10px] leading-relaxed">
              <li><span className="font-bold text-xs">Epochs:</span> The protocol operates on 7 day epochs.</li>
              <li><span className="font-bold text-xs">Withdrawal Terms:</span> a 7 day withdrawal period is required, however, funds will continue generating yield during this period until claimed.</li>
              <li>
                <span className="font-bold text-xs">Claims:</span> Funds can be claimed only after meeting both conditions:
                <ul className="ml-4 mt-1 space-y-0.5">
                  <li>- The 7 day withdrawal period has expired.</li>
              <li>- The current epoch cycle has completed.</li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Earn;
