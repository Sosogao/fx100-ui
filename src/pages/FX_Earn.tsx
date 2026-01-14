import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChevronDown, ChevronUp, Info, X } from "lucide-react";
import FX_Header from "@/components/layout/FX_Header";
import Footer from "@/components/layout/Footer";
import { useState } from "react";
import fxusdIcon from "@/assets/fxusd.webp";
import usdcIcon from "@/assets/usdc.webp";

const FX_Earn = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isCurvePoolOpen, setIsCurvePoolOpen] = useState(false);
  const [isGhoPoolOpen, setIsGhoPoolOpen] = useState(false);
  const [isReUsdPoolOpen, setIsReUsdPoolOpen] = useState(false);
  const [isFxSavePoolOpen, setIsFxSavePoolOpen] = useState(false);
  const [depositDialogOpen, setDepositDialogOpen] = useState(false);
  const [withdrawDialogOpen, setWithdrawDialogOpen] = useState(false);
  const [curveDepositDialogOpen, setCurveDepositDialogOpen] = useState(false);
  const [curveWithdrawDialogOpen, setCurveWithdrawDialogOpen] = useState(false);
  const [ghoDepositDialogOpen, setGhoDepositDialogOpen] = useState(false);
  const [ghoWithdrawDialogOpen, setGhoWithdrawDialogOpen] = useState(false);
  const [reUsdDepositDialogOpen, setReUsdDepositDialogOpen] = useState(false);
  const [reUsdWithdrawDialogOpen, setReUsdWithdrawDialogOpen] = useState(false);
  const [fxSaveDepositDialogOpen, setFxSaveDepositDialogOpen] = useState(false);
  const [fxSaveWithdrawDialogOpen, setFxSaveWithdrawDialogOpen] = useState(false);
  const [afxnPoolOpen, setAfxnPoolOpen] = useState(false);
  const [afxnDepositDialogOpen, setAfxnDepositDialogOpen] = useState(false);
  const [afxnWithdrawDialogOpen, setAfxnWithdrawDialogOpen] = useState(false);
  const [privacyPoolOpen, setPrivacyPoolOpen] = useState(false);
  const [privacyDepositDialogOpen, setPrivacyDepositDialogOpen] = useState(false);
  const [privacyWithdrawDialogOpen, setPrivacyWithdrawDialogOpen] = useState(false);
  const [afxnUnlimitedApprove, setAfxnUnlimitedApprove] = useState(true);
  const [ethFxnPoolOpen, setEthFxnPoolOpen] = useState(false);
  const [ethFxnDepositDialogOpen, setEthFxnDepositDialogOpen] = useState(false);
  const [ethFxnWithdrawDialogOpen, setEthFxnWithdrawDialogOpen] = useState(false);
  const [fxnCvxFxnPoolOpen, setFxnCvxFxnPoolOpen] = useState(false);
  const [fxnCvxFxnDepositDialogOpen, setFxnCvxFxnDepositDialogOpen] = useState(false);
  const [fxnCvxFxnWithdrawDialogOpen, setFxnCvxFxnWithdrawDialogOpen] = useState(false);
  const [fxnSdFxnPoolOpen, setFxnSdFxnPoolOpen] = useState(false);
  const [fxnSdFxnDepositDialogOpen, setFxnSdFxnDepositDialogOpen] = useState(false);
  const [fxnSdFxnWithdrawDialogOpen, setFxnSdFxnWithdrawDialogOpen] = useState(false);
  const [selectedAfxnToken, setSelectedAfxnToken] = useState<"FXN" | "cvxFXN" | "stkCvxFxn" | "ETH" | "WETH" | "USDT" | "USDC">("FXN");
  const [showAfxnTokenDropdown, setShowAfxnTokenDropdown] = useState(false);
  const [selectedAfxnWithdrawToken, setSelectedAfxnWithdrawToken] = useState<"cvxFXN" | "FXN">("cvxFXN");
  const [showAfxnWithdrawTokenDropdown, setShowAfxnWithdrawTokenDropdown] = useState(false);
  const [selectedToken, setSelectedToken] = useState<"USDC" | "fxUSD">("USDC");
  const [showTokenDropdown, setShowTokenDropdown] = useState(false);
  const [stakeEnabled, setStakeEnabled] = useState(true);
  const [selectedYield, setSelectedYield] = useState<"wstETH" | "FXN" | "USD">("wstETH");
  const [unlimitedApprove, setUnlimitedApprove] = useState(true);
  const [unstakeAndWithdraw, setUnstakeAndWithdraw] = useState(true);
  const [chargeFee, setChargeFee] = useState(false);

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

  const seniorTranche = [
    { name: seniorDescription, apr: "424.28%", tvl: "$8,975,268.62", deposit: "$0.00", age: 18, pnl: "+45.67%", positive: true },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <FX_Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        <h1 className="text-xl font-bold mb-4 tracking-tight">Stake fxUSD or USDC</h1>

        {/* fxUSD Stability Pool Gauge */}
        <div className="mb-4">
          <Collapsible open={isOpen} onOpenChange={setIsOpen}>
            <div className="bg-[#1a4d3f]/30 border border-[#2d6b4f]/50 rounded-lg overflow-hidden">
              {/* Header Row - Hidden on Mobile */}
              <div className="hidden md:block bg-[#0f2f24]/50 px-4 py-2">
                <div className="grid grid-cols-5 gap-4 text-[11px] text-muted-foreground">
                  <div>Pool</div>
                  <div>TVL</div>
                  <div>APR Range</div>
                  <div>Deposit</div>
                  <div>Earned</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-4">
                {/* Mobile Stacked Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={usdcIcon} alt="USDC" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm">fxUSD Stability Pool Gauge</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        Earn wstETH from Lido staking & trading fees + FXN emissions
                      </div>
                    </div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">TVL</span>
                      <div className="text-right">
                        <div className="font-medium text-[11px]">$101,789,691.98</div>
                        <div className="text-muted-foreground text-[10px]">101,625,871.07</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-start">
                      <span className="text-muted-foreground text-[10px]">APR Range</span>
                      <div className="text-right">
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="flex items-center gap-1 mb-1">
                                <span className="text-[11px]">6.93% -&gt; 6.93%</span>
                                <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent side="top" align="start" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                              <div>
                                <div className="font-bold text-foreground mb-2">Yield in wstETH</div>
                                <div className="mb-2">
                                  <div className="font-semibold text-foreground">Current APR</div>
                                  <div className="ml-2">6.93% -&gt; 6.93%</div>
                                </div>
                                <div>
                                  <div className="font-semibold text-foreground">Projected APR</div>
                                  <div className="ml-2">11.08% -&gt; 11.08%</div>
                                </div>
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="flex items-center gap-1">
                                <span className="text-[11px]">7.81% -&gt; 19.53%</span>
                                <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent side="top" align="start" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                              <div>
                                <div className="font-bold text-foreground mb-2">Yield in FXN</div>
                                <div className="mb-2">
                                  <div className="font-semibold text-foreground">Current APR</div>
                                  <div className="ml-2">7.82% -&gt; 19.56%</div>
                                </div>
                                <div>
                                  <div className="font-semibold text-foreground">Projected APR</div>
                                  <div className="ml-2">7.81% -&gt; 19.52%</div>
                                </div>
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Deposit</span>
                      <div className="text-right">
                        <div className="text-[11px]">-</div>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Earned</span>
                      <div className="text-[11px]">-</div>
                    </div>
                  </div>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-5 gap-4 items-start">
                  {/* Pool Column */}
                  <div className="flex items-start gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={usdcIcon} alt="USDC" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">fxUSD Stability Pool Gauge</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        Earn wstETH from Lido staking & trading fees + FXN emissions
                      </div>
                    </div>
                  </div>

                  {/* TVL Column */}
                  <div className="text-sm">
                    <div className="font-medium">$101,789,691.98</div>
                    <div className="text-muted-foreground">101,625,871.07</div>
                  </div>

                  {/* APR Range Column */}
                  <div className="text-sm">
                    <TooltipProvider delayDuration={100}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center gap-1 mb-1">
                            <span>6.93% -&gt; 6.93%</span>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="top" align="start" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                          <div>
                            <div className="font-bold text-foreground mb-2">Yield in wstETH</div>
                            <div className="mb-2">
                              <div className="font-semibold text-foreground">Current APR</div>
                              <div className="ml-2">6.93% -&gt; 6.93%</div>
                            </div>
                            <div>
                              <div className="font-semibold text-foreground">Projected APR</div>
                              <div className="ml-2">11.08% -&gt; 11.08%</div>
                            </div>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <TooltipProvider delayDuration={100}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center gap-1">
                            <span>7.81% -&gt; 19.53%</span>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="top" align="start" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                          <div>
                            <div className="font-bold text-foreground mb-2">Yield in FXN</div>
                            <div className="mb-2">
                              <div className="font-semibold text-foreground">Current APR</div>
                              <div className="ml-2">7.82% -&gt; 19.56%</div>
                            </div>
                            <div>
                              <div className="font-semibold text-foreground">Projected APR</div>
                              <div className="ml-2">7.81% -&gt; 19.52%</div>
                            </div>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>

                  {/* Deposit Column */}
                  <div className="text-sm">
                    <div className="mb-1">-</div>
                    <div>-</div>
                  </div>

                  {/* Earned Column */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm">-</div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                {/* Collapsible Content */}
                <CollapsibleContent>
                  <div className="mt-6 pt-6 border-t border-[#2d6b4f]">
                    <p className="text-sm text-muted-foreground mb-2">
                      Stake USDC or <span className="underline">fxUSD</span> here to earn LSD, trading fees and FXN rewards
                    </p>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-medium">Current APR: 6.93% -&gt; 6.93%</span>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </TooltipTrigger>
                          <TooltipContent side="right" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                            <div className="space-y-3">
                              <div>
                                <div className="font-bold text-foreground mb-2">Yield in wstETH</div>
                                <div className="mb-2">
                                  <div className="font-semibold text-foreground">Current APR</div>
                                  <div className="ml-2 space-y-0.5">
                                    <div>Base APR: -%</div>
                                    <div>wstETH APR: 6.93%</div>
                                  </div>
                                </div>
                                <div>
                                  <div className="font-semibold text-foreground">Projected APR</div>
                                  <div className="ml-2 space-y-0.5">
                                    <div>Base APR: -%</div>
                                    <div>wstETH APR: 11.08%</div>
                                  </div>
                                </div>
                              </div>
                              <div className="border-t border-border pt-3">
                                <div className="font-bold text-foreground mb-2">Yield in FXN</div>
                                <div className="mb-2">
                                  <div className="font-semibold text-foreground">Current APR</div>
                                  <div className="ml-2 space-y-0.5">
                                    <div>FXN APR: 7.82% -&gt; 19.56%</div>
                                    <div>Base APR: -%</div>
                                  </div>
                                </div>
                                <div>
                                  <div className="font-semibold text-foreground">Projected APR</div>
                                  <div className="ml-2 space-y-0.5">
                                    <div>FXN APR: 7.81% -&gt; 19.52%</div>
                                    <div>Base APR: -%</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        onClick={() => setDepositDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Deposit
                      </button>
                      <button 
                        onClick={() => setWithdrawDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Withdraw
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim FXN
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim Rewards
                      </button>
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </div>
          </Collapsible>
        </div>

        {/* USDC+fxUSD Curve Pool */}
        <div className="mb-4">
          <Collapsible open={isCurvePoolOpen} onOpenChange={setIsCurvePoolOpen}>
            <div className="bg-[#1e3a8a]/20 border border-[#3b82f6]/30 rounded-lg overflow-hidden">
              {/* Header Row - Hidden on Mobile */}
              <div className="hidden md:block bg-[#1e3a8a]/30 px-4 py-2">
                <div className="grid grid-cols-5 gap-4 text-[11px] text-muted-foreground">
                  <div>Pool</div>
                  <div>TVL</div>
                  <div>APR Range</div>
                  <div>Deposit</div>
                  <div>Earned</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-4">
                {/* Mobile Stacked Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={usdcIcon} alt="USDC" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm">USDC+fxUSD</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        USDC+fxUSD Curve Pool
                      </div>
                    </div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                        {isCurvePoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">TVL</span>
                      <div className="text-right">
                        <div className="font-medium text-[11px]">$14,707,952.96</div>
                        <div className="text-muted-foreground text-[10px]">14,599,913.6</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">APR Range</span>
                      <div className="text-[11px]">6.81 % -&gt; 16.22 %</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Deposit</span>
                      <div className="text-[11px]">-</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Earned</span>
                      <div className="text-[11px]">-</div>
                    </div>
                  </div>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-5 gap-4 items-start">
                  {/* Pool Column */}
                  <div className="flex items-start gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={usdcIcon} alt="USDC" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">USDC+fxUSD</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        USDC+fxUSD Curve Pool
                      </div>
                    </div>
                  </div>

                  {/* TVL Column */}
                  <div className="text-sm">
                    <div className="font-medium">$14,707,952.96</div>
                    <div className="text-muted-foreground">14,599,913.6</div>
                  </div>

                  {/* APR Range Column */}
                  <div className="text-sm">
                    6.81 % -&gt; 16.22 %
                  </div>

                  {/* Deposit Column */}
                  <div className="text-sm">
                    <div className="mb-1">-</div>
                    <div>-</div>
                  </div>

                  {/* Earned Column */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm">-</div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors">
                        {isCurvePoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                {/* Collapsible Content */}
                <CollapsibleContent>
                  <div className="mt-6 pt-6 border-t border-[#3b82f6]/30">
                    <p className="text-sm text-muted-foreground mb-2">
                      Deposit liquidity into the <span className="underline">USDC+fxUSD</span>, and then stake your LP tokens here to earn rewards
                    </p>
                    
                    <div className="text-[10px] text-muted-foreground mb-2">
                      Earn Page URL: <a href="https://fx.aladdin.club/v2/earn/17" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline">https://fx.aladdin.club/v2/earn/17</a>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-medium">Projected APR: 6.81 % -&gt; 16.22 %</span>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </TooltipTrigger>
                          <TooltipContent side="right" className="bg-card border border-border p-3 text-[10px] text-muted-foreground max-w-xs">
                            <div className="space-y-2">
                              <div>
                                <div className="font-bold text-foreground mb-1">Convex APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Base APR : 0.49 %</div>
                                  <div>CRV : 0.05 %</div>
                                  <div>CVX : 0.00 %</div>
                                </div>
                              </div>
                              <div>
                                <div className="font-bold text-foreground mb-1">FXN APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Min APR : 6.27 %</div>
                                  <div>Max APR : 15.68 %</div>
                                </div>
                              </div>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>

                    <div className="flex items-center gap-3 mb-3 text-[10px]">
                      <span className="font-medium">Earn:</span>
                      <div className="flex items-center gap-1">
                        <img src={fxusdIcon} alt="fxUSD" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-4 text-[10px]">
                      <span className="font-medium">Rewards:</span>
                      <div className="flex items-center gap-2">
                        <img src={usdcIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                        <img src={fxusdIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                        <img src={usdcIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        onClick={() => setCurveDepositDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Deposit
                      </button>
                      <button 
                        onClick={() => setCurveWithdrawDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Withdraw
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim FXN
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim Rewards
                      </button>
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </div>
          </Collapsible>
        </div>

        {/* GHO+fxUSD Curve Pool */}
        <div className="mb-4">
          <Collapsible open={isGhoPoolOpen} onOpenChange={setIsGhoPoolOpen}>
            <div className="bg-[#1e3a8a]/20 border border-[#3b82f6]/30 rounded-lg overflow-hidden">
              {/* Header Row - Hidden on Mobile */}
              <div className="hidden md:block bg-[#1e3a8a]/30 px-4 py-2">
                <div className="grid grid-cols-5 gap-4 text-[11px] text-muted-foreground">
                  <div>Pool</div>
                  <div>TVL</div>
                  <div>APR Range</div>
                  <div>Deposit</div>
                  <div>Earned</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-4">
                {/* Mobile Stacked Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="GHO" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm">GHO+fxUSD</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        GHO+fxUSD Curve Pool
                      </div>
                    </div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                        {isGhoPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">TVL</span>
                      <div className="text-right">
                        <div className="font-medium text-[11px]">$2,241,420.86</div>
                        <div className="text-muted-foreground text-[10px]">2,220,107.82</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">APR Range</span>
                      <div className="text-[11px]">8.83 % -&gt; 18.73 %</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Deposit</span>
                      <div className="text-[11px]">-</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Earned</span>
                      <div className="text-[11px]">-</div>
                    </div>
                  </div>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-5 gap-4 items-start">
                  {/* Pool Column */}
                  <div className="flex items-start gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="GHO" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">GHO+fxUSD</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        GHO+fxUSD Curve Pool
                      </div>
                    </div>
                  </div>

                  {/* TVL Column */}
                  <div className="text-sm">
                    <div className="font-medium">$2,241,420.86</div>
                    <div className="text-muted-foreground">2,220,107.82</div>
                  </div>

                  {/* APR Range Column */}
                  <div className="text-sm">
                    8.83 % -&gt; 18.73 %
                  </div>

                  {/* Deposit Column */}
                  <div className="text-sm">
                    <div className="mb-1">-</div>
                    <div>-</div>
                  </div>

                  {/* Earned Column */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm">-</div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors">
                        {isGhoPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                {/* Collapsible Content */}
                <CollapsibleContent>
                  <div className="mt-6 pt-6 border-t border-[#3b82f6]/30">
                    <p className="text-sm text-muted-foreground mb-2">
                      Deposit liquidity into the <span className="underline">GHO+fxUSD</span>, and then stake your LP tokens here to earn rewards
                    </p>
                    
                    <div className="text-[10px] text-muted-foreground mb-2">
                      Earn Page URL: <a href="https://fx.aladdin.club/v2/earn/9" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline">https://fx.aladdin.club/v2/earn/9</a>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-medium">Projected APR: 8.83 % -&gt; 18.73 %</span>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </TooltipTrigger>
                          <TooltipContent side="right" className="bg-card border border-border p-3 text-[10px] text-muted-foreground max-w-xs">
                            <div className="space-y-2">
                              <div>
                                <div className="font-bold text-foreground mb-1">Convex APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Base APR : 0.49 %</div>
                                  <div>CRV : 0.05 %</div>
                                  <div>CVX : 0.00 %</div>
                                </div>
                              </div>
                              <div>
                                <div className="font-bold text-foreground mb-1">FXN APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Min APR : 8.29 %</div>
                                  <div>Max APR : 18.19 %</div>
                                </div>
                              </div>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>

                    <div className="flex items-center gap-3 mb-3 text-[10px]">
                      <span className="font-medium">Earn:</span>
                      <div className="flex items-center gap-1">
                        <img src={fxusdIcon} alt="fxUSD" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-4 text-[10px]">
                      <span className="font-medium">Rewards:</span>
                      <div className="flex items-center gap-2">
                        <img src={usdcIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                        <img src={fxusdIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        onClick={() => setGhoDepositDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Deposit
                      </button>
                      <button 
                        onClick={() => setGhoWithdrawDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Withdraw
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim FXN
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim Rewards
                      </button>
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </div>
          </Collapsible>
        </div>

        {/* reUSD+fxUSD Curve Pool */}
        <div className="mb-4">
          <Collapsible open={isReUsdPoolOpen} onOpenChange={setIsReUsdPoolOpen}>
            <div className="bg-[#1e3a8a]/20 border border-[#3b82f6]/30 rounded-lg overflow-hidden">
              {/* Header Row - Hidden on Mobile */}
              <div className="hidden md:block bg-[#1e3a8a]/30 px-4 py-2">
                <div className="grid grid-cols-5 gap-4 text-[11px] text-muted-foreground">
                  <div>Pool</div>
                  <div>TVL</div>
                  <div>APR Range</div>
                  <div>Deposit</div>
                  <div>Earned</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-4">
                {/* Mobile Stacked Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="reUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm">reUSD+fxUSD</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        reUSD+fxUSD Curve Pool
                      </div>
                    </div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                        {isReUsdPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">TVL</span>
                      <div className="text-right">
                        <div className="font-medium text-[11px]">$3,113,733.62</div>
                        <div className="text-muted-foreground text-[10px]">3,131,583.65</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">APR Range</span>
                      <div className="text-[11px]">9.94 % -&gt; 14.3 %</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Deposit</span>
                      <div className="text-[11px]">-</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Earned</span>
                      <div className="text-[11px]">-</div>
                    </div>
                  </div>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-5 gap-4 items-start">
                  {/* Pool Column */}
                  <div className="flex items-start gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="reUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">reUSD+fxUSD</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        reUSD+fxUSD Curve Pool
                      </div>
                    </div>
                  </div>

                  {/* TVL Column */}
                  <div className="text-sm">
                    <div className="font-medium">$3,113,733.62</div>
                    <div className="text-muted-foreground">3,131,583.65</div>
                  </div>

                  {/* APR Range Column */}
                  <div className="text-sm">
                    9.94 % -&gt; 14.3 %
                  </div>

                  {/* Deposit Column */}
                  <div className="text-sm">
                    <div className="mb-1">-</div>
                    <div>-</div>
                  </div>

                  {/* Earned Column */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm">-</div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors">
                        {isReUsdPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                {/* Collapsible Content */}
                <CollapsibleContent>
                  <div className="mt-6 pt-6 border-t border-[#3b82f6]/30">
                    <p className="text-sm text-muted-foreground mb-2">
                      Deposit liquidity into the <span className="underline">reUSD+fxUSD</span>, and then stake your LP tokens here to earn rewards
                    </p>
                    
                    <div className="text-[10px] text-muted-foreground mb-2">
                      Earn Page URL: <a href="https://fx.aladdin.club/v2/earn/24" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline">https://fx.aladdin.club/v2/earn/24</a>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-medium">Projected APR: 9.94 % -&gt; 14.3 %</span>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </TooltipTrigger>
                          <TooltipContent side="right" className="bg-card border border-border p-3 text-[10px] text-muted-foreground max-w-xs">
                            <div className="space-y-2">
                              <div>
                                <div className="font-bold text-foreground mb-1">Convex APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Base APR : 0.49 %</div>
                                  <div>CRV : 0.05 %</div>
                                  <div>CVX : 0.00 %</div>
                                </div>
                              </div>
                              <div>
                                <div className="font-bold text-foreground mb-1">FXN APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Min APR : 9.40 %</div>
                                  <div>Max APR : 13.76 %</div>
                                </div>
                              </div>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>

                    <div className="flex items-center gap-3 mb-3 text-[10px]">
                      <span className="font-medium">Earn:</span>
                      <div className="flex items-center gap-1">
                        <img src={fxusdIcon} alt="fxUSD" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-4 text-[10px]">
                      <span className="font-medium">Rewards:</span>
                      <div className="flex items-center gap-2">
                        <img src={usdcIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                        <img src={fxusdIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        onClick={() => setReUsdDepositDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Deposit
                      </button>
                      <button 
                        onClick={() => setReUsdWithdrawDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Withdraw
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim FXN
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim Rewards
                      </button>
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </div>
          </Collapsible>
        </div>

        {/* fxSAVE+scrvUSD Curve Pool */}
        <div className="mb-4">
          <Collapsible open={isFxSavePoolOpen} onOpenChange={setIsFxSavePoolOpen}>
            <div className="bg-[#1e3a8a]/20 border border-[#3b82f6]/30 rounded-lg overflow-hidden">
              {/* Header Row - Hidden on Mobile */}
              <div className="hidden md:block bg-[#1e3a8a]/30 px-4 py-2">
                <div className="grid grid-cols-5 gap-4 text-[11px] text-muted-foreground">
                  <div>Pool</div>
                  <div>TVL</div>
                  <div>APR Range</div>
                  <div>Deposit</div>
                  <div>Earned</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-4">
                {/* Mobile Stacked Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={usdcIcon} alt="scrvUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm">fxSAVE+scrvUSD</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        fxSAVE+scrvUSD Curve Pool
                      </div>
                    </div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                        {isFxSavePoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">TVL</span>
                      <div className="text-right">
                        <div className="font-medium text-[11px]">$1,284,125.47</div>
                        <div className="text-muted-foreground text-[10px]">1,239,383.71</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">APR Range</span>
                      <div className="text-[11px]">6.53 % -&gt; 7.08 %</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Deposit</span>
                      <div className="text-[11px]">-</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Earned</span>
                      <div className="text-[11px]">-</div>
                    </div>
                  </div>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-5 gap-4 items-start">
                  {/* Pool Column */}
                  <div className="flex items-start gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={usdcIcon} alt="scrvUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">fxSAVE+scrvUSD</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        fxSAVE+scrvUSD Curve Pool
                      </div>
                    </div>
                  </div>

                  {/* TVL Column */}
                  <div className="text-sm">
                    <div className="font-medium">$1,284,125.47</div>
                    <div className="text-muted-foreground">1,239,383.71</div>
                  </div>

                  {/* APR Range Column */}
                  <div className="text-sm">
                    6.53 % -&gt; 7.08 %
                  </div>

                  {/* Deposit Column */}
                  <div className="text-sm">
                    <div className="mb-1">-</div>
                    <div>-</div>
                  </div>

                  {/* Earned Column */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm">-</div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors">
                        {isFxSavePoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                {/* Collapsible Content */}
                <CollapsibleContent>
                  <div className="mt-6 pt-6 border-t border-[#3b82f6]/30">
                    <p className="text-sm text-muted-foreground mb-2">
                      Deposit liquidity into the <span className="underline">fxSAVE+scrvUSD</span>, and then stake your LP tokens here to earn rewards
                    </p>
                    
                    <div className="text-[10px] text-muted-foreground mb-2">
                      Earn Page URL: <a href="https://fx.aladdin.club/v2/earn/25" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline">https://fx.aladdin.club/v2/earn/25</a>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-medium">Projected APR: 6.53 % -&gt; 7.08 %</span>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </TooltipTrigger>
                          <TooltipContent side="right" className="bg-card border border-border p-3 text-[10px] text-muted-foreground max-w-xs">
                            <div className="space-y-2">
                              <div>
                                <div className="font-bold text-foreground mb-1">Convex APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Base APR : 0.49 %</div>
                                  <div>CRV : 0.05 %</div>
                                  <div>CVX : 0.00 %</div>
                                </div>
                              </div>
                              <div>
                                <div className="font-bold text-foreground mb-1">FXN APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Min APR : 5.99 %</div>
                                  <div>Max APR : 6.54 %</div>
                                </div>
                              </div>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>

                    <div className="flex items-center gap-3 mb-3 text-[10px]">
                      <span className="font-medium">Earn:</span>
                      <div className="flex items-center gap-1">
                        <img src={fxusdIcon} alt="fxUSD" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-4 text-[10px]">
                      <span className="font-medium">Rewards:</span>
                      <div className="flex items-center gap-2">
                        <img src={usdcIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                        <img src={fxusdIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        onClick={() => setFxSaveDepositDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Deposit
                      </button>
                      <button 
                        onClick={() => setFxSaveWithdrawDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Withdraw
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim FXN
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim Rewards
                      </button>
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </div>
          </Collapsible>
        </div>

        <h1 className="text-xl font-bold mb-4 tracking-tight">FX² Autocompounding Pool</h1>

        {/* aFXN Autocompounding Pool */}
        <div className="mb-4">
          <Collapsible open={afxnPoolOpen} onOpenChange={setAfxnPoolOpen}>
            <div className="bg-[#1a4d3f]/30 border border-[#2d6b4f]/50 rounded-lg overflow-hidden">
              {/* Header Row - Hidden on Mobile */}
              <div className="hidden md:block bg-[#0f2f24]/50 px-4 py-2">
                <div className="grid grid-cols-5 gap-4 text-[11px] text-muted-foreground">
                  <div>Pool</div>
                  <div>AUM</div>
                  <div>APR Range</div>
                  <div>Index</div>
                  <div>My Balance</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-4">
                {/* Mobile Stacked Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="aFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={usdcIcon} alt="cvxFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm">aFXN</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        cvxFXN Autocompounding Pool
                      </div>
                    </div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                        {afxnPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">AUM</span>
                      <div className="text-right">
                        <div className="font-medium text-[11px]">$997,446.60</div>
                        <div className="text-muted-foreground text-[10px]">26,817.12 cvxFXN</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-start">
                      <span className="text-muted-foreground text-[10px]">APR Range</span>
                      <div className="text-right">
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="flex items-center gap-1">
                                <span className="text-[11px]">25.12%</span>
                                <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent side="top" align="start" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                              <div>
                                <div className="font-bold text-foreground mb-2">Current APR</div>
                                <div className="mb-3">aFXN APR: 21.62%</div>
                                <div className="font-bold text-foreground mb-2">Projected APR</div>
                                <div>aFXN APR: 25.09%</div>
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Index</span>
                      <div className="text-right">
                        <div className="text-[11px]">1.2871</div>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">My Balance</span>
                      <div className="text-[11px]">-</div>
                    </div>
                  </div>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-5 gap-4 items-start">
                  {/* Pool Column */}
                  <div className="flex items-start gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="aFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={usdcIcon} alt="cvxFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">aFXN</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        cvxFXN Autocompounding Pool
                      </div>
                    </div>
                  </div>

                  {/* AUM Column */}
                  <div className="text-sm">
                    <div className="font-medium">$997,446.60</div>
                    <div className="text-muted-foreground">26,817.12 cvxFXN</div>
                  </div>

                  {/* APR Range Column */}
                  <div className="text-sm">
                    <TooltipProvider delayDuration={100}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center gap-1">
                            <span>25.12%</span>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="top" align="start" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                          <div>
                            <div className="font-bold text-foreground mb-2">Current APR</div>
                            <div className="mb-3">aFXN APR: 21.62%</div>
                            <div className="font-bold text-foreground mb-2">Projected APR</div>
                            <div>aFXN APR: 25.09%</div>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>

                  {/* Index Column */}
                  <div className="text-sm">
                    <div className="mb-1">1.2871</div>
                  </div>

                  {/* My Balance Column */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm">-</div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors">
                        {afxnPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                {/* Collapsible Content */}
                <CollapsibleContent>
                  <div className="mt-6 pt-6 border-t border-[#2d6b4f]">
                    <p className="text-sm text-muted-foreground mb-4">
                      Concentrator <a href="#" className="underline">aFXN</a> is an auto-compounding asset, no need to claim frequently.
                    </p>
                    
                    <p className="text-sm text-muted-foreground mb-4">
                      Powered by <span className="text-foreground">Concentrator</span>
                    </p>
                    
                    <p className="text-sm text-muted-foreground mb-6">
                      The underlying asset of aFXN is <a href="#" className="underline">cvxFXN</a>
                    </p>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setAfxnDepositDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Deposit
                      </button>
                      <button 
                        onClick={() => setAfxnWithdrawDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Withdraw
                      </button>
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </div>
          </Collapsible>
        </div>

        <h1 className="text-xl font-bold mb-4 tracking-tight">Privacy Pools</h1>

        {/* fxUSD Privacy Pool */}
        <div className="mb-4">
          <Collapsible open={privacyPoolOpen} onOpenChange={setPrivacyPoolOpen}>
            <div className="bg-[#b8860b]/20 border border-[#daa520]/50 rounded-lg overflow-hidden">
              {/* Header Row - Hidden on Mobile */}
              <div className="hidden md:block bg-[#b8860b]/30 px-4 py-2">
                <div className="grid grid-cols-4 gap-4 text-[11px] text-muted-foreground">
                  <div>Pool</div>
                  <div>AUM</div>
                  <div>APR Range</div>
                  <div>My Balance</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-4">
                {/* Mobile Stacked Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm">fxUSD</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        fxUSD Privacy Pool
                      </div>
                    </div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                        {privacyPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">AUM</span>
                      <div className="text-right">
                        <div className="font-medium text-[11px]">$0.00</div>
                        <div className="text-muted-foreground text-[10px]">0.00 fxUSD</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-start">
                      <span className="text-muted-foreground text-[10px]">APR Range</span>
                      <div className="text-right">
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="flex items-center gap-1">
                                <span className="text-[11px]">0.00%</span>
                                <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent side="top" align="start" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                              <div>
                                <div className="font-bold text-foreground mb-2">Current APR</div>
                                <div className="mb-3">Privacy Pool APR: 0.00%</div>
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">My Balance</span>
                      <div className="text-[11px]">-</div>
                    </div>
                  </div>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-4 gap-4 items-start">
                  {/* Pool Column */}
                  <div className="flex items-start gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">fxUSD</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        fxUSD Privacy Pool
                      </div>
                    </div>
                  </div>

                  {/* AUM Column */}
                  <div className="text-sm">
                    <div className="font-medium">$0.00</div>
                    <div className="text-muted-foreground">0.00 fxUSD</div>
                  </div>

                  {/* APR Range Column */}
                  <div className="text-sm">
                    <TooltipProvider delayDuration={100}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center gap-1">
                            <span>0.00%</span>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="top" align="start" className="bg-card border border-border p-4 text-[10px] text-muted-foreground max-w-xs">
                          <div>
                            <div className="font-bold text-foreground mb-2">Current APR</div>
                            <div className="mb-3">Privacy Pool APR: 0.00%</div>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>

                  {/* My Balance Column */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm">-</div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors">
                        {privacyPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                {/* Collapsible Content */}
                <CollapsibleContent>
                  <div className="mt-6 pt-6 border-t border-[#daa520]">
                    <p className="text-sm text-muted-foreground mb-4">
                      Funds deposited in this <a href="https://privacypools.com/pools/1/fxusd" target="_blank" rel="noopener noreferrer" className="text-[#daa520] hover:underline">pool</a> allow your fxUSD to be Private on Ethereum
                    </p>
                    
                    <p className="text-sm text-muted-foreground">
                      Powered by <a href="https://privacypools.com/" target="_blank" rel="noopener noreferrer" className="text-foreground hover:underline">Privacy Pools</a>
                    </p>
                  </div>
                </CollapsibleContent>
              </div>
            </div>
          </Collapsible>
        </div>

        <h1 className="text-xl font-bold mb-4 tracking-tight">Stake FXN Curve LPs</h1>

        {/* ETH+FXN Curve Pool */}
        <div className="mb-4">
          <Collapsible open={ethFxnPoolOpen} onOpenChange={setEthFxnPoolOpen}>
            <div className="bg-[#1e3a8a]/20 border border-[#3b82f6]/30 rounded-lg overflow-hidden">
              {/* Header Row - Hidden on Mobile */}
              <div className="hidden md:block bg-[#1e3a8a]/30 px-4 py-2">
                <div className="grid grid-cols-5 gap-4 text-[11px] text-muted-foreground">
                  <div>Pool</div>
                  <div>TVL</div>
                  <div>APR Range</div>
                  <div>Deposit</div>
                  <div>Earned</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-4">
                {/* Mobile Stacked Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={usdcIcon} alt="ETH" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="FXN" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm">ETH+FXN</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        ETH+FXN Curve Pool
                      </div>
                    </div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                        {ethFxnPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">TVL</span>
                      <div className="text-right">
                        <div className="font-medium text-[11px]">$586,291.18</div>
                        <div className="text-muted-foreground text-[10px]">776.53</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">APR Range</span>
                      <div className="text-[11px]">9.48% -&gt; 22.97%</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Deposit</span>
                      <div className="text-[11px]">-</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Earned</span>
                      <div className="text-[11px]">-</div>
                    </div>
                  </div>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-5 gap-4 items-start">
                  {/* Pool Column */}
                  <div className="flex items-start gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={usdcIcon} alt="ETH" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="FXN" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">ETH+FXN</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        ETH+FXN Curve Pool
                      </div>
                    </div>
                  </div>

                  {/* TVL Column */}
                  <div className="text-sm">
                    <div className="font-medium">$586,291.18</div>
                    <div className="text-muted-foreground">776.53</div>
                  </div>

                  {/* APR Range Column */}
                  <div className="text-sm">
                    9.48% -&gt; 22.97%
                  </div>

                  {/* Deposit Column */}
                  <div className="text-sm">
                    <div className="mb-1">-</div>
                    <div>-</div>
                  </div>

                  {/* Earned Column */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm">-</div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors">
                        {ethFxnPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                {/* Collapsible Content */}
                <CollapsibleContent>
                  <div className="mt-6 pt-6 border-t border-[#3b82f6]/30">
                    <p className="text-sm text-muted-foreground mb-2">
                      Deposit liquidity into the <span className="underline">ETH+FXN</span>, and then stake your LP tokens here to earn rewards
                    </p>
                    
                    <div className="text-[10px] text-muted-foreground mb-2">
                      Earn Page URL: <a href="https://fx.aladdin.club/v2/earn/1" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline">https://fx.aladdin.club/v2/earn/1</a>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-medium">Projected APR: 9.48% -&gt; 22.97%</span>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </TooltipTrigger>
                          <TooltipContent side="right" className="bg-card border border-border p-3 text-[10px] text-muted-foreground max-w-xs">
                            <div className="space-y-2">
                              <div>
                                <div className="font-bold text-foreground mb-1">Convex APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Base APR: 0.49%</div>
                                  <div>CRV: 0.05%</div>
                                  <div>CVX: 0.00%</div>
                                </div>
                              </div>
                              <div>
                                <div className="font-bold text-foreground mb-1">FXN APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Min APR: 6.27%</div>
                                  <div>Max APR: 15.68%</div>
                                </div>
                              </div>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>

                    <div className="flex items-center gap-3 mb-3 text-[10px]">
                      <span className="font-medium">Earn:</span>
                      <div className="flex items-center gap-1">
                        <img src={fxusdIcon} alt="FXN" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-4 text-[10px]">
                      <span className="font-medium">Rewards:</span>
                      <div className="flex items-center gap-2">
                        <img src={usdcIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                        <img src={fxusdIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        onClick={() => setEthFxnDepositDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Deposit
                      </button>
                      <button 
                        onClick={() => setEthFxnWithdrawDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Withdraw
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim FXN
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim Rewards
                      </button>
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </div>
          </Collapsible>
        </div>

        {/* FXN+cvxFXN Curve Pool */}
        <div className="mb-4">
          <Collapsible open={fxnCvxFxnPoolOpen} onOpenChange={setFxnCvxFxnPoolOpen}>
            <div className="bg-[#1e3a8a]/20 border border-[#3b82f6]/30 rounded-lg overflow-hidden">
              {/* Header Row - Hidden on Mobile */}
              <div className="hidden md:block bg-[#1e3a8a]/30 px-4 py-2">
                <div className="grid grid-cols-5 gap-4 text-[11px] text-muted-foreground">
                  <div>Pool</div>
                  <div>TVL</div>
                  <div>APR Range</div>
                  <div>Deposit</div>
                  <div>Earned</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-4">
                {/* Mobile Stacked Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="FXN" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="cvxFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm">FXN+cvxFXN</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        FXN+cvxFXN Curve Pool
                      </div>
                    </div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                        {fxnCvxFxnPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">TVL</span>
                      <div className="text-right">
                        <div className="font-medium text-[11px]">$1,583,433.07</div>
                        <div className="text-muted-foreground text-[10px]">42,181.12</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">APR Range</span>
                      <div className="text-[11px]">9.77% -&gt; 16.87%</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Deposit</span>
                      <div className="text-[11px]">-</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Earned</span>
                      <div className="text-[11px]">-</div>
                    </div>
                  </div>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-5 gap-4 items-start">
                  {/* Pool Column */}
                  <div className="flex items-start gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="FXN" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="cvxFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">FXN+cvxFXN</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        FXN+cvxFXN Curve Pool
                      </div>
                    </div>
                  </div>

                  {/* TVL Column */}
                  <div className="text-sm">
                    <div className="font-medium">$1,583,433.07</div>
                    <div className="text-muted-foreground">42,181.12</div>
                  </div>

                  {/* APR Range Column */}
                  <div className="text-sm">
                    9.77% -&gt; 16.87%
                  </div>

                  {/* Deposit Column */}
                  <div className="text-sm">
                    <div className="mb-1">-</div>
                    <div>-</div>
                  </div>

                  {/* Earned Column */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm">-</div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors">
                        {fxnCvxFxnPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                {/* Collapsible Content */}
                <CollapsibleContent>
                  <div className="mt-6 pt-6 border-t border-[#3b82f6]/30">
                    <p className="text-sm text-muted-foreground mb-2">
                      Deposit liquidity into the <span className="underline">FXN+cvxFXN</span>, and then stake your LP tokens here to earn rewards
                    </p>
                    
                    <div className="text-[10px] text-muted-foreground mb-2">
                      Earn Page URL: <a href="https://fx.aladdin.club/v2/earn/2" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline">https://fx.aladdin.club/v2/earn/2</a>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-medium">Projected APR: 9.77% -&gt; 16.87%</span>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </TooltipTrigger>
                          <TooltipContent side="right" className="bg-card border border-border p-3 text-[10px] text-muted-foreground max-w-xs">
                            <div className="space-y-2">
                              <div>
                                <div className="font-bold text-foreground mb-1">Convex APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Base APR: 0.49%</div>
                                  <div>CRV: 0.05%</div>
                                  <div>CVX: 0.00%</div>
                                </div>
                              </div>
                              <div>
                                <div className="font-bold text-foreground mb-1">FXN APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Min APR: 6.27%</div>
                                  <div>Max APR: 15.68%</div>
                                </div>
                              </div>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>

                    <div className="flex items-center gap-3 mb-3 text-[10px]">
                      <span className="font-medium">Earn:</span>
                      <div className="flex items-center gap-1">
                        <img src={fxusdIcon} alt="FXN" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-4 text-[10px]">
                      <span className="font-medium">Rewards:</span>
                      <div className="flex items-center gap-2">
                        <img src={usdcIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                        <img src={fxusdIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        onClick={() => setFxnCvxFxnDepositDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Deposit
                      </button>
                      <button 
                        onClick={() => setFxnCvxFxnWithdrawDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Withdraw
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim FXN
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim Rewards
                      </button>
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </div>
          </Collapsible>
        </div>

        {/* FXN+sdFXN Curve Pool */}
        <div className="mb-4">
          <Collapsible open={fxnSdFxnPoolOpen} onOpenChange={setFxnSdFxnPoolOpen}>
            <div className="bg-[#1e3a8a]/20 border border-[#3b82f6]/30 rounded-lg overflow-hidden">
              {/* Header Row - Hidden on Mobile */}
              <div className="hidden md:block bg-[#1e3a8a]/30 px-4 py-2">
                <div className="grid grid-cols-5 gap-4 text-[11px] text-muted-foreground">
                  <div>Pool</div>
                  <div>TVL</div>
                  <div>APR Range</div>
                  <div>Deposit</div>
                  <div>Earned</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-4">
                {/* Mobile Stacked Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="FXN" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="sdFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm">FXN+sdFXN</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        FXN+sdFXN Curve Pool
                      </div>
                    </div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                        {fxnSdFxnPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">TVL</span>
                      <div className="text-right">
                        <div className="font-medium text-[11px]">$125,745.21</div>
                        <div className="text-muted-foreground text-[10px]">3,360.75</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">APR Range</span>
                      <div className="text-[11px]">10.01% -&gt; 24.65%</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Deposit</span>
                      <div className="text-[11px]">-</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Earned</span>
                      <div className="text-[11px]">-</div>
                    </div>
                  </div>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-5 gap-4 items-start">
                  {/* Pool Column */}
                  <div className="flex items-start gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      <img src={fxusdIcon} alt="FXN" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={fxusdIcon} alt="sdFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">FXN+sdFXN</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        FXN+sdFXN Curve Pool
                      </div>
                    </div>
                  </div>

                  {/* TVL Column */}
                  <div className="text-sm">
                    <div className="font-medium">$125,745.21</div>
                    <div className="text-muted-foreground">3,360.75</div>
                  </div>

                  {/* APR Range Column */}
                  <div className="text-sm">
                    10.01% -&gt; 24.65%
                  </div>

                  {/* Deposit Column */}
                  <div className="text-sm">
                    <div className="mb-1">-</div>
                    <div>-</div>
                  </div>

                  {/* Earned Column */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm">-</div>
                    <CollapsibleTrigger asChild>
                      <button className="w-8 h-8 rounded-full border border-border bg-background/50 hover:bg-background flex items-center justify-center transition-colors">
                        {fxnSdFxnPoolOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                {/* Collapsible Content */}
                <CollapsibleContent>
                  <div className="mt-6 pt-6 border-t border-[#3b82f6]/30">
                    <p className="text-sm text-muted-foreground mb-2">
                      Deposit liquidity into the <span className="underline">FXN+sdFXN</span>, and then stake your LP tokens here to earn rewards
                    </p>
                    
                    <div className="text-[10px] text-muted-foreground mb-2">
                      Earn Page URL: <a href="https://fx.aladdin.club/v2/earn/3" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline">https://fx.aladdin.club/v2/earn/3</a>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-medium">Projected APR: 10.01% -&gt; 24.65%</span>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-3 h-3 text-muted-foreground cursor-default" />
                          </TooltipTrigger>
                          <TooltipContent side="right" className="bg-card border border-border p-3 text-[10px] text-muted-foreground max-w-xs">
                            <div className="space-y-2">
                              <div>
                                <div className="font-bold text-foreground mb-1">Convex APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Base APR: 0.49%</div>
                                  <div>CRV: 0.05%</div>
                                  <div>CVX: 0.00%</div>
                                </div>
                              </div>
                              <div>
                                <div className="font-bold text-foreground mb-1">FXN APR</div>
                                <div className="ml-2 space-y-0.5">
                                  <div>Min APR: 6.27%</div>
                                  <div>Max APR: 15.68%</div>
                                </div>
                              </div>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>

                    <div className="flex items-center gap-3 mb-3 text-[10px]">
                      <span className="font-medium">Earn:</span>
                      <div className="flex items-center gap-1">
                        <img src={fxusdIcon} alt="FXN" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-4 text-[10px]">
                      <span className="font-medium">Rewards:</span>
                      <div className="flex items-center gap-2">
                        <img src={usdcIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                        <img src={fxusdIcon} alt="reward" className="w-4 h-4 rounded-full" />
                        <span>-</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        onClick={() => setFxnSdFxnDepositDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Deposit
                      </button>
                      <button 
                        onClick={() => setFxnSdFxnWithdrawDialogOpen(true)}
                        className="h-7 px-2 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-semibold transition-colors"
                      >
                        Withdraw
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim FXN
                      </button>
                      <button className="h-7 px-2 text-[9px] bg-background text-white border border-[#ef4444] hover:bg-[#ef4444]/10 rounded font-semibold transition-colors">
                        Claim Rewards
                      </button>
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </div>
          </Collapsible>
        </div>

        <h1 className="text-xl font-bold mb-4 tracking-tight">f(x) Earn</h1>

        {/* Static Pool Boxes - Header */}
        <div className="hidden md:block bg-[#1e3a8a]/30 px-4 py-2 rounded-t-lg border border-[#3b82f6]/30 border-b-0">
          <div className="grid grid-cols-6 gap-4 text-[11px] text-muted-foreground">
            <div>Pool/Token Name</div>
            <div>Protocol/Platform</div>
            <div>Category</div>
            <div>TVL</div>
            <div>APR Range</div>
            <div></div>
          </div>
        </div>

        {/* fxSAVE YT 30OCT2025 - Lagoon */}
        <div className="mb-4 bg-[#2c3553] border border-[#3b82f6]/30 rounded-lg md:rounded-t-none overflow-hidden">
          <div className="p-4">
            <div className="md:hidden space-y-2 text-sm mb-4">
              <div className="flex items-center gap-3">
                <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full" />
                <div>
                  <div className="font-semibold text-sm">fxSAVE YT 30OCT2025</div>
                  <div className="text-[10px] text-muted-foreground">Lagoon - Ethereum</div>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">Category</span>
                <span className="text-[10px]">Yield</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">TVL</span>
                <span className="text-[10px]">$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">APR Range</span>
                <span className="text-[10px]">0.00%</span>
              </div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>

            <div className="hidden md:grid grid-cols-6 gap-4 items-center text-sm">
              <div className="flex items-center gap-3">
                <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full" />
                <span className="font-medium">fxSAVE YT 30OCT2025</span>
              </div>
              <div>
                <div className="font-medium text-sm">Lagoon</div>
                <div className="text-[10px] text-muted-foreground">Ethereum</div>
              </div>
              <div>Yield</div>
              <div>$0.00</div>
              <div>0.00%</div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* fxSAVE - Morpho */}
        <div className="mb-4 bg-[#2c3553] border border-[#3b82f6]/30 rounded-lg overflow-hidden">
          <div className="p-4">
            <div className="md:hidden space-y-2 text-sm mb-4">
              <div className="flex items-center gap-3">
                <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full" />
                <div>
                  <div className="font-semibold text-sm">fxSAVE</div>
                  <div className="text-[10px] text-muted-foreground">Morpho - Ethereum</div>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">Category</span>
                <span className="text-[10px]">Lending</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">TVL</span>
                <span className="text-[10px]">$2.66M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">APR Range</span>
                <span className="text-[10px]">8.85%</span>
              </div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>

            <div className="hidden md:grid grid-cols-6 gap-4 items-center text-sm">
              <div className="flex items-center gap-3">
                <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full" />
                <span className="font-medium">fxSAVE</span>
              </div>
              <div>
                <div className="font-medium text-sm">Morpho</div>
                <div className="text-[10px] text-muted-foreground">Ethereum</div>
              </div>
              <div>Lending</div>
              <div>$2.66M</div>
              <div>8.85%</div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* fxUSD/USDC - Fluid */}
        <div className="mb-4 bg-[#2c3553] border border-[#3b82f6]/30 rounded-lg overflow-hidden">
          <div className="p-4">
            <div className="md:hidden space-y-2 text-sm mb-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                  <img src={usdcIcon} alt="USDC" className="w-8 h-8 rounded-full border-2 border-background" />
                </div>
                <div>
                  <div className="font-semibold text-sm">fxUSD/USDC</div>
                  <div className="text-[10px] text-muted-foreground">Fluid - Ethereum</div>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">Category</span>
                <span className="text-[10px]">Lending</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">TVL</span>
                <span className="text-[10px]">$442.82K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">APR Range</span>
                <span className="text-[10px]">4.94%</span>
              </div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>

            <div className="hidden md:grid grid-cols-6 gap-4 items-center text-sm">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img src={fxusdIcon} alt="fxUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                  <img src={usdcIcon} alt="USDC" className="w-8 h-8 rounded-full border-2 border-background" />
                </div>
                <span className="font-medium">fxUSD/USDC</span>
              </div>
              <div>
                <div className="font-medium text-sm">Fluid</div>
                <div className="text-[10px] text-muted-foreground">Ethereum</div>
              </div>
              <div>Lending</div>
              <div>$442.82K</div>
              <div>4.94%</div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* fxSAVE - Spectra */}
        <div className="mb-4 bg-[#2c3553] border border-[#3b82f6]/30 rounded-lg overflow-hidden">
          <div className="p-4">
            <div className="md:hidden space-y-2 text-sm mb-4">
              <div className="flex items-center gap-3">
                <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full" />
                <div>
                  <div className="font-semibold text-sm">fxSAVE</div>
                  <div className="text-[10px] text-muted-foreground">Spectra - Ethereum</div>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">Category</span>
                <span className="text-[10px]">Yield</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">TVL</span>
                <span className="text-[10px]">$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">APR Range</span>
                <span className="text-[10px]">0.00%</span>
              </div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>

            <div className="hidden md:grid grid-cols-6 gap-4 items-center text-sm">
              <div className="flex items-center gap-3">
                <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full" />
                <span className="font-medium">fxSAVE</span>
              </div>
              <div>
                <div className="font-medium text-sm">Spectra</div>
                <div className="text-[10px] text-muted-foreground">Ethereum</div>
              </div>
              <div>Yield</div>
              <div>$0.00</div>
              <div>0.00%</div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* fxSAVE - Pendle */}
        <div className="mb-4 bg-[#2c3553] border border-[#3b82f6]/30 rounded-lg overflow-hidden">
          <div className="p-4">
            <div className="md:hidden space-y-2 text-sm mb-4">
              <div className="flex items-center gap-3">
                <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full" />
                <div>
                  <div className="font-semibold text-sm">fxSAVE</div>
                  <div className="text-[10px] text-muted-foreground">Pendle - Ethereum</div>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">Category</span>
                <span className="text-[10px]">Yield</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">TVL</span>
                <span className="text-[10px]">$4.04M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">APR Range</span>
                <span className="text-[10px]">9.19%</span>
              </div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>

            <div className="hidden md:grid grid-cols-6 gap-4 items-center text-sm">
              <div className="flex items-center gap-3">
                <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full" />
                <span className="font-medium">fxSAVE</span>
              </div>
              <div>
                <div className="font-medium text-sm">Pendle</div>
                <div className="text-[10px] text-muted-foreground">Ethereum</div>
              </div>
              <div>Yield</div>
              <div>$4.04M</div>
              <div>9.19%</div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* crvUSD+fxSAVE - Convex */}
        <div className="mb-4 bg-[#2c3553] border border-[#3b82f6]/30 rounded-lg overflow-hidden">
          <div className="p-4">
            <div className="md:hidden space-y-2 text-sm mb-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img src={usdcIcon} alt="crvUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                  <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full border-2 border-background" />
                </div>
                <div>
                  <div className="font-semibold text-sm">crvUSD+fxSAVE</div>
                  <div className="text-[10px] text-muted-foreground">Convex - Ethereum</div>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">Category</span>
                <span className="text-[10px]">Lending</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">TVL</span>
                <span className="text-[10px]">$10.74M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-[10px]">APR Range</span>
                <span className="text-[10px]">5.03%</span>
              </div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>

            <div className="hidden md:grid grid-cols-6 gap-4 items-center text-sm">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img src={usdcIcon} alt="crvUSD" className="w-8 h-8 rounded-full border-2 border-background" />
                  <img src={fxusdIcon} alt="fxSAVE" className="w-8 h-8 rounded-full border-2 border-background" />
                </div>
                <span className="font-medium">crvUSD+fxSAVE</span>
              </div>
              <div>
                <div className="font-medium text-sm">Convex</div>
                <div className="text-[10px] text-muted-foreground">Ethereum</div>
              </div>
              <div>Lending</div>
              <div>$10.74M</div>
              <div>5.03%</div>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:underline flex items-center gap-1">
                Open <span className="text-xs">↗</span>
              </a>
            </div>
          </div>
        </div>

      </main>

      <Footer />

      {/* Deposit Dialog */}
      <Dialog open={depositDialogOpen} onOpenChange={setDepositDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">Deposit</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Token Selector */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-center justify-between">
                <div className="relative">
                  <button 
                    onClick={() => setShowTokenDropdown(!showTokenDropdown)}
                    className="flex items-center gap-2 hover:bg-secondary rounded px-2 py-1 transition-colors"
                  >
                    <img 
                      src={selectedToken === "USDC" ? usdcIcon : fxusdIcon} 
                      alt={selectedToken}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-[10px] font-medium">{selectedToken}</span>
                    <ChevronDown className="w-3 h-3 text-muted-foreground" />
                  </button>
                  {showTokenDropdown && (
                    <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded shadow-lg z-50 min-w-[140px] overflow-hidden">
                      <button
                        onClick={() => {
                          setSelectedToken("USDC");
                          setShowTokenDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-secondary transition-colors text-left"
                      >
                        <img src={usdcIcon} alt="USDC" className="w-5 h-5 rounded-full" />
                        <span className="text-[10px]">USDC</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedToken("fxUSD");
                          setShowTokenDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-secondary transition-colors text-left"
                      >
                        <img src={fxusdIcon} alt="fxUSD" className="w-5 h-5 rounded-full" />
                        <span className="text-[10px]">fxUSD</span>
                      </button>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-muted-foreground">Balance: -</span>
                  <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                    Max
                  </button>
                </div>
              </div>
            </div>

            {/* Stake Toggle */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[10px] font-medium mb-0.5">
                  Stake (Earn LSD yield and FXN rewards)
                </div>
                <p className="text-[9px] text-muted-foreground leading-relaxed">
                  Enable staking to an FXN gauge and earn LSD yield and boosted FXN rewards (via veFXN).
                </p>
              </div>
              <button
                onClick={() => setStakeEnabled(!stakeEnabled)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 flex-shrink-0 ${
                  stakeEnabled ? 'bg-[#60a5fa]' : 'bg-[#6b7280]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${
                    stakeEnabled ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Choose Yield */}
            <div>
              <h3 className="text-[10px] font-medium mb-2">Choose Yield</h3>
              <div className="space-y-1.5">
                {/* Yield in wstETH */}
                <button
                  onClick={() => setSelectedYield("wstETH")}
                  className={`w-full text-left p-2.5 rounded border transition-colors ${
                    selectedYield === "wstETH" 
                      ? "border-[#60a5fa] bg-secondary/80" 
                      : "border-border bg-card hover:bg-secondary/50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      selectedYield === "wstETH" ? "border-[#60a5fa]" : "border-border"
                    }`}>
                      {selectedYield === "wstETH" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#60a5fa]" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-[10px] mb-0.5">Yield in wstETH</div>
                      <div className="text-[9px] text-muted-foreground">APR: 6.93% -&gt; 6.93%</div>
                    </div>
                  </div>
                </button>

                {/* Yield in FXN */}
                <button
                  onClick={() => setSelectedYield("FXN")}
                  className={`w-full text-left p-2.5 rounded border transition-colors ${
                    selectedYield === "FXN" 
                      ? "border-[#60a5fa] bg-secondary/80" 
                      : "border-border bg-card hover:bg-secondary/50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      selectedYield === "FXN" ? "border-[#60a5fa]" : "border-border"
                    }`}>
                      {selectedYield === "FXN" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#60a5fa]" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-[10px] mb-0.5">Yield in FXN</div>
                      <div className="text-[9px] text-muted-foreground">APR: 7.86% -&gt; 19.64%</div>
                    </div>
                  </div>
                </button>

                {/* Yield in USD */}
                <button
                  onClick={() => setSelectedYield("USD")}
                  className={`w-full text-left p-2.5 rounded border transition-colors ${
                    selectedYield === "USD" 
                      ? "border-[#60a5fa] bg-secondary/80" 
                      : "border-border bg-card hover:bg-secondary/50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      selectedYield === "USD" ? "border-[#60a5fa]" : "border-border"
                    }`}>
                      {selectedYield === "USD" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#60a5fa]" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-[10px] mb-0.5">Yield in USD</div>
                      <div className="text-[9px] text-muted-foreground">APY: 7.17%</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Unlimited Approve */}
            <div className="flex items-center justify-between">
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

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Approve & Deposit & Stake
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Withdraw Dialog */}
      <Dialog open={withdrawDialogOpen} onOpenChange={setWithdrawDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">Withdraw</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* FXN Gauge Display */}
            <div className="bg-card border border-border rounded p-3">
              <span className="text-[10px] text-muted-foreground">FXN Gauge</span>
            </div>

            {/* Unstake & Withdraw Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-medium">Unstake & Withdraw</span>
              <button
                onClick={() => setUnstakeAndWithdraw(!unstakeAndWithdraw)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  unstakeAndWithdraw ? 'bg-[#60a5fa]' : 'bg-[#6b7280]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${
                    unstakeAndWithdraw ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-center justify-between mb-2">
                <input 
                  type="text" 
                  placeholder="-"
                  className="bg-transparent text-[10px] outline-none flex-1"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Fast Withdrawal Fee Toggle */}
            <div className="flex items-start justify-between gap-3">
              <span className="text-[10px] font-medium">Charge me a 1% fee to receive funds immediately</span>
              <button
                onClick={() => setChargeFee(!chargeFee)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 flex-shrink-0 ${
                  chargeFee ? 'bg-[#60a5fa]' : 'bg-[#6b7280]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${
                    chargeFee ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Claim Info */}
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground">
                You can claim fxUSD+USDC after <span className="font-semibold text-foreground">60</span> minutes
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Unstake & Withdraw
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Curve Pool Deposit Dialog */}
      <Dialog open={curveDepositDialogOpen} onOpenChange={setCurveDepositDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">USDC+fxUSD</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">USDC+fxUSD</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Unlimited Approve */}
            <div className="flex items-center justify-between">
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

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Approve & Deposit
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Curve Pool Withdraw Dialog */}
      <Dialog open={curveWithdrawDialogOpen} onOpenChange={setCurveWithdrawDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">USDC+fxUSD</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">USDC+fxUSD</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Withdraw
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ETH+FXN Pool Deposit Dialog */}
      <Dialog open={ethFxnDepositDialogOpen} onOpenChange={setEthFxnDepositDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">ETH+FXN</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">ETH+FXN</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Unlimited Approve */}
            <div className="flex items-center justify-between">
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

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Approve & Deposit
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ETH+FXN Pool Withdraw Dialog */}
      <Dialog open={ethFxnWithdrawDialogOpen} onOpenChange={setEthFxnWithdrawDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">ETH+FXN</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">ETH+FXN</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Withdraw
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* FXN+cvxFXN Pool Deposit Dialog */}
      <Dialog open={fxnCvxFxnDepositDialogOpen} onOpenChange={setFxnCvxFxnDepositDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">FXN+cvxFXN</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">FXN+cvxFXN</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Unlimited Approve */}
            <div className="flex items-center justify-between">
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

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Approve & Deposit
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* FXN+cvxFXN Pool Withdraw Dialog */}
      <Dialog open={fxnCvxFxnWithdrawDialogOpen} onOpenChange={setFxnCvxFxnWithdrawDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">FXN+cvxFXN</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">FXN+cvxFXN</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Withdraw
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* FXN+sdFXN Pool Deposit Dialog */}
      <Dialog open={fxnSdFxnDepositDialogOpen} onOpenChange={setFxnSdFxnDepositDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">FXN+sdFXN</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">FXN+sdFXN</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Unlimited Approve */}
            <div className="flex items-center justify-between">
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

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Approve & Deposit
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* FXN+sdFXN Pool Withdraw Dialog */}
      <Dialog open={fxnSdFxnWithdrawDialogOpen} onOpenChange={setFxnSdFxnWithdrawDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">FXN+sdFXN</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">FXN+sdFXN</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Withdraw
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* GHO Pool Deposit Dialog */}
      <Dialog open={ghoDepositDialogOpen} onOpenChange={setGhoDepositDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">GHO+fxUSD</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">GHO+fxUSD</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Unlimited Approve */}
            <div className="flex items-center justify-between">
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

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Approve & Deposit
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* GHO Pool Withdraw Dialog */}
      <Dialog open={ghoWithdrawDialogOpen} onOpenChange={setGhoWithdrawDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">GHO+fxUSD</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">GHO+fxUSD</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Withdraw
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* reUSD Pool Deposit Dialog */}
      <Dialog open={reUsdDepositDialogOpen} onOpenChange={setReUsdDepositDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">reUSD+fxUSD</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">reUSD+fxUSD</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Unlimited Approve */}
            <div className="flex items-center justify-between">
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

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Approve & Deposit
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* reUSD Pool Withdraw Dialog */}
      <Dialog open={reUsdWithdrawDialogOpen} onOpenChange={setReUsdWithdrawDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">reUSD+fxUSD</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">reUSD+fxUSD</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Withdraw
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* fxSAVE Pool Deposit Dialog */}
      <Dialog open={fxSaveDepositDialogOpen} onOpenChange={setFxSaveDepositDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">fxSAVE+scrvUSD</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">fxSAVE+scrvUSD</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Unlimited Approve */}
            <div className="flex items-center justify-between">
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

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Approve & Deposit
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* fxSAVE Pool Withdraw Dialog */}
      <Dialog open={fxSaveWithdrawDialogOpen} onOpenChange={setFxSaveWithdrawDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">fxSAVE+scrvUSD</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Amount Input */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] text-muted-foreground">fxSAVE+scrvUSD</span>
                <input 
                  type="text" 
                  placeholder="0"
                  className="bg-transparent text-[10px] outline-none text-right flex-1 ml-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Balance: -</span>
                <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                  Max
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Withdraw
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* aFXN Pool Deposit Dialog */}
      <Dialog open={afxnDepositDialogOpen} onOpenChange={setAfxnDepositDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">aFXN</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Token Selector */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-center justify-between">
                <div className="relative">
                  <button 
                    onClick={() => setShowAfxnTokenDropdown(!showAfxnTokenDropdown)}
                    className="flex items-center gap-2 hover:bg-secondary rounded px-2 py-1 transition-colors"
                  >
                    <img 
                      src={fxusdIcon} 
                      alt={selectedAfxnToken}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-[10px] font-medium">{selectedAfxnToken}</span>
                    <ChevronDown className="w-3 h-3 text-muted-foreground" />
                  </button>
                  {showAfxnTokenDropdown && (
                    <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded shadow-lg z-50 min-w-[140px] overflow-hidden">
                      <button
                        onClick={() => {
                          setSelectedAfxnToken("FXN");
                          setShowAfxnTokenDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-secondary transition-colors text-left"
                      >
                        <img src={fxusdIcon} alt="FXN" className="w-5 h-5 rounded-full" />
                        <span className="text-[10px]">FXN</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedAfxnToken("cvxFXN");
                          setShowAfxnTokenDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-secondary transition-colors text-left"
                      >
                        <img src={fxusdIcon} alt="cvxFXN" className="w-5 h-5 rounded-full" />
                        <span className="text-[10px]">cvxFXN</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedAfxnToken("stkCvxFxn");
                          setShowAfxnTokenDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-secondary transition-colors text-left"
                      >
                        <img src={fxusdIcon} alt="stkCvxFxn" className="w-5 h-5 rounded-full" />
                        <span className="text-[10px]">stkCvxFxn</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedAfxnToken("ETH");
                          setShowAfxnTokenDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-secondary transition-colors text-left"
                      >
                        <img src={usdcIcon} alt="ETH" className="w-5 h-5 rounded-full" />
                        <span className="text-[10px]">ETH</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedAfxnToken("WETH");
                          setShowAfxnTokenDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-secondary transition-colors text-left"
                      >
                        <img src={usdcIcon} alt="WETH" className="w-5 h-5 rounded-full" />
                        <span className="text-[10px]">WETH</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedAfxnToken("USDT");
                          setShowAfxnTokenDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-secondary transition-colors text-left"
                      >
                        <img src={fxusdIcon} alt="USDT" className="w-5 h-5 rounded-full" />
                        <span className="text-[10px]">USDT</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedAfxnToken("USDC");
                          setShowAfxnTokenDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-secondary transition-colors text-left"
                      >
                        <img src={usdcIcon} alt="USDC" className="w-5 h-5 rounded-full" />
                        <span className="text-[10px]">USDC</span>
                      </button>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-muted-foreground">Balance: -</span>
                  <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                    Max
                  </button>
                </div>
              </div>
            </div>

            {/* Min Received */}
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-muted-foreground">Min. Received:</span>
              <span>-</span>
            </div>

            {/* Unlimited Approve */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-medium">Unlimited Approve</span>
              <button
                onClick={() => setAfxnUnlimitedApprove(!afxnUnlimitedApprove)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  afxnUnlimitedApprove ? 'bg-[#60a5fa]' : 'bg-[#6b7280]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${
                    afxnUnlimitedApprove ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Approve & Deposit
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* aFXN Pool Withdraw Dialog */}
      <Dialog open={afxnWithdrawDialogOpen} onOpenChange={setAfxnWithdrawDialogOpen}>
        <DialogContent className="bg-background border border-border max-w-md p-0">
          <DialogHeader className="p-4 pb-3">
            <DialogTitle className="text-base font-bold">aFXN</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-3">
            {/* Token Selector */}
            <div className="bg-card border border-border rounded p-3">
              <div className="flex items-center justify-between">
                <div className="relative">
                  <button 
                    onClick={() => setShowAfxnWithdrawTokenDropdown(!showAfxnWithdrawTokenDropdown)}
                    className="flex items-center gap-2 hover:bg-secondary rounded px-2 py-1 transition-colors"
                  >
                    <img 
                      src={fxusdIcon} 
                      alt={selectedAfxnWithdrawToken}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-[10px] font-medium">{selectedAfxnWithdrawToken}</span>
                    <ChevronDown className="w-3 h-3 text-muted-foreground" />
                  </button>
                  {showAfxnWithdrawTokenDropdown && (
                    <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded shadow-lg z-50 min-w-[140px] overflow-hidden">
                      <button
                        onClick={() => {
                          setSelectedAfxnWithdrawToken("cvxFXN");
                          setShowAfxnWithdrawTokenDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-secondary transition-colors text-left"
                      >
                        <img src={fxusdIcon} alt="cvxFXN" className="w-5 h-5 rounded-full" />
                        <span className="text-[10px]">cvxFXN</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedAfxnWithdrawToken("FXN");
                          setShowAfxnWithdrawTokenDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-secondary transition-colors text-left"
                      >
                        <img src={fxusdIcon} alt="FXN" className="w-5 h-5 rounded-full" />
                        <span className="text-[10px]">FXN</span>
                      </button>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-muted-foreground">Balance: -</span>
                  <button className="h-5 px-1.5 text-[9px] bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 rounded font-medium transition-colors">
                    Max
                  </button>
                </div>
              </div>
            </div>

            {/* Min Received */}
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-muted-foreground">Min. Received:</span>
              <span>-</span>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button className="px-6 py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
                Withdraw
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FX_Earn;
