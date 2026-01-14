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
import C_Vault_Header from "@/components/layout/C_Vault_Header";
import Footer from "@/components/layout/Footer";
import { useState } from "react";
import fxusdIcon from "@/assets/fxusd.webp";
import usdcIcon from "@/assets/usdc.webp";
import concentratorLogo from "@/assets/concentrator-logo.svg";

const C_Vault = () => {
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
      <C_Vault_Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        <h1 className="text-xl font-bold mb-4 tracking-tight">Concentrator Compounders</h1>

        {/* Concentrator aFXN Pool */}
        <div className="mb-4">
          <Collapsible open={ethFxnPoolOpen} onOpenChange={setEthFxnPoolOpen}>
            <div className="bg-[#1e3a8a]/20 border border-[#3b82f6]/30 rounded-lg overflow-hidden">
              {/* Header Row - Hidden on Mobile */}
              <div className="hidden md:block bg-[#1e3a8a]/30 px-4 py-2">
                <div className="grid grid-cols-5 gap-4 text-[11px] text-muted-foreground">
                  <div>Asset</div>
                  <div>APY</div>
                  <div>AUM</div>
                  <div>Current Index</div>
                  <div>My Balance</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-4">
                {/* Mobile Stacked Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex-shrink-0 flex -space-x-2">
                      <img src={fxusdIcon} alt="aFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={usdcIcon} alt="cvxFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        Concentrator
                      </div>
                      <div className="font-semibold text-sm">aFXN</div>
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
                      <span className="text-muted-foreground text-[10px]">APY</span>
                      <div className="text-sm flex items-center gap-1">
                        <span>22.46%</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="w-3 h-3 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="text-xs">Current APR for this pool</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]"></span>
                      <div className="text-sm text-muted-foreground">(proj 22.98%)</div>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">AUM</span>
                      <div className="text-right">
                        <div className="font-medium text-sm">$955,011.91</div>
                        <div className="text-muted-foreground text-sm">27,389.0381 cvxFXN</div>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">Current Index</span>
                      <div className="text-sm">1.2963</div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-[10px]">My Balance</span>
                      <div className="text-sm">-</div>
                    </div>
                  </div>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-5 gap-4 items-start">
                  {/* Pool Column */}
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 flex -space-x-2">
                      <img src={fxusdIcon} alt="aFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                      <img src={usdcIcon} alt="cvxFXN" className="w-8 h-8 rounded-full border-2 border-background" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        Concentrator
                      </div>
                      <div className="font-semibold text-sm">aFXN</div>
                    </div>
                  </div>

                  {/* APY Column */}
                  <div className="text-sm">
                    <div className="flex items-center gap-1">
                      <span>22.46%</span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="w-3 h-3 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="text-xs">Current APR for this pool</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <div className="text-muted-foreground text-sm">(proj 22.98%)</div>
                  </div>

                  {/* AUM Column */}
                  <div className="text-sm">
                    <div className="font-medium">$955,011.91</div>
                    <div className="text-muted-foreground">27,389.0381 cvxFXN</div>
                  </div>

                  {/* Current Index Column */}
                  <div className="text-sm">
                    <div>1.2963</div>
                  </div>

                  {/* My Balance Column */}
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
                    <div className="text-[11px] mb-4 space-y-1 text-[#60a5fa]">
                      <p>
                        Concentrator <span className="text-foreground">aFXN</span> is an auto-compounding asset. There is no need to claim frequently.
                      </p>
                      <p>
                        The underlying asset of aFXN is <span className="text-foreground">cvxFXN</span>. The income source of this compounder is Convex's staking yield of cvxFXN.
                      </p>
                    </div>

                    <button className="flex items-center gap-1.5 text-[10px] text-[#60a5fa] hover:text-[#93c5fd] mb-4 transition-colors">
                      <span className="text-xl leading-none">+</span>
                      <span>Add aFXN to Wallet</span>
                    </button>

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

export default C_Vault;
