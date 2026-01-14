import FX_Header from "@/components/layout/FX_Header";
import Footer from "@/components/layout/Footer";
import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { ChevronDown } from "lucide-react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import usdcLogo from "@/assets/usdc.webp";
import fxusdLogo from "@/assets/fxusd.webp";

const FX_Bridge = () => {
  const [fromChain, setFromChain] = useState("Ethereum");
  const [toChain, setToChain] = useState("Base");
  const [selectedToken, setSelectedToken] = useState<"USDC" | "fxUSD" | "fxUSD Stability Pool">("USDC");
  const [amount, setAmount] = useState("");
  const [showTokenDropdown, setShowTokenDropdown] = useState(false);

  const getTokenLogo = (token: string) => {
    if (token === "fxUSD" || token === "fxUSD Stability Pool") return fxusdLogo;
    return usdcLogo; // Default for USDC
  };

  const handleSwapChains = () => {
    const temp = fromChain;
    setFromChain(toChain);
    setToChain(temp);
  };

  const chains = ["Ethereum", "Base"];
  const tokens: ("USDC" | "fxUSD" | "fxUSD Stability Pool")[] = ["USDC", "fxUSD", "fxUSD Stability Pool"];

  return (
    <div className="min-h-screen flex flex-col">
      <FX_Header hideNav />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        <h1 className="text-xl font-bold mb-4 tracking-tight">Bridge</h1>

        <div className="bg-card border border-border-prominent rounded p-4">
          {/* From Section */}
          <div className="mb-3">
            <label className="text-[10px] text-muted-foreground mb-1.5 block font-medium">From</label>
            <Menubar className="border-0 bg-transparent p-0 h-auto w-full">
              <MenubarMenu>
                <MenubarTrigger className="w-full text-[10px] bg-primary text-primary-foreground hover:opacity-90 transition-colors flex items-center justify-between gap-1 font-medium border border-border px-3 py-1.5 rounded h-auto data-[state=open]:bg-primary">
                  {fromChain}
                  <ChevronDown className="w-3 h-3" />
                </MenubarTrigger>
                <MenubarContent className="bg-card border-border w-full min-w-[200px]">
                  {chains.map((chain) => (
                    <MenubarItem key={chain} asChild>
                      <button
                        onClick={() => setFromChain(chain)}
                        className="w-full text-left text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer"
                      >
                        {chain}
                      </button>
                    </MenubarItem>
                  ))}
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center -my-2 relative z-10">
            <button
              onClick={handleSwapChains}
              className="bg-card border-2 border-border rounded-full p-2 hover:bg-muted transition-colors"
            >
              <ArrowLeftRight className="w-5 h-5 text-primary" />
            </button>
          </div>

          {/* To Section */}
          <div className="mb-4">
            <label className="text-[10px] text-muted-foreground mb-1.5 block font-medium">To</label>
            <Menubar className="border-0 bg-transparent p-0 h-auto w-full">
              <MenubarMenu>
                <MenubarTrigger className="w-full text-[10px] bg-primary text-primary-foreground hover:opacity-90 transition-colors flex items-center justify-between gap-1 font-medium border border-border px-3 py-1.5 rounded h-auto data-[state=open]:bg-primary">
                  {toChain}
                  <ChevronDown className="w-3 h-3" />
                </MenubarTrigger>
                <MenubarContent className="bg-card border-border w-full min-w-[200px]">
                  {chains.map((chain) => (
                    <MenubarItem key={chain} asChild>
                      <button
                        onClick={() => setToChain(chain)}
                        className="w-full text-left text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer"
                      >
                        {chain}
                      </button>
                    </MenubarItem>
                  ))}
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </div>

          {/* Token Amount Section */}
          <div className="bg-background border border-border rounded p-3 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="relative">
                <button 
                  onClick={() => setShowTokenDropdown(!showTokenDropdown)}
                  className="flex items-center gap-2 hover:bg-secondary rounded px-2 py-1 transition-colors"
                >
                  <img 
                    src={getTokenLogo(selectedToken)} 
                    alt={selectedToken}
                    className="w-5 h-5"
                  />
                  <span className="text-[10px] font-medium">{selectedToken}</span>
                  <ChevronDown className="w-3 h-3 text-muted-foreground" />
                </button>
                {showTokenDropdown && (
                  <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded shadow-lg z-50 min-w-[180px]">
                    {tokens.map((token) => (
                      <button
                        key={token}
                        onClick={() => {
                          setSelectedToken(token);
                          setShowTokenDropdown(false);
                        }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-[10px] hover:bg-secondary transition-colors"
                      >
                        <img src={getTokenLogo(token)} alt={token} className="w-5 h-5" />
                        <span>{token}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="text-right">
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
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

          {/* Transfer Button */}
          <div className="flex justify-center">
            <button className="w-[20%] min-w-[120px] py-2.5 rounded text-[11px] font-semibold bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 transition-colors">
              Transfer
            </button>
          </div>
        </div>

        {/* Notice Section */}
        <div className="mt-4 bg-card border border-border-prominent rounded p-4">
          <h2 className="text-base font-bold text-foreground mb-3">Notice</h2>
          
          <h3 className="text-sm font-bold text-foreground mb-2">Risk Disclaimer:</h3>
          
          <div className="space-y-3 text-[11px] text-muted-foreground leading-relaxed">
              <p>
                The bridge relies on third-party services provided by Layer Zero Labs, and Aladdin DAO does 
                not guarantee the accuracy, completeness, or reliability of such services. Users acknowledge 
                and agree that Aladdin DAO is not responsible for the performance or availability of third-party services.
              </p>
              
              <p>
                In case of a bridge exploit or vulnerability Aladdin DAO shall not be liable for any losses, 
                damages, or claims arising out of or in connection with the use of the. Users expressly 
                understand and agree that their use of the service is at their own risk. Aladdin DAO reserves 
                the right to modify, suspend, or discontinue this bridge at any time without prior notice. Users 
                acknowledge that Aladdin DAO is not liable for any consequences resulting from such actions.
              </p>
              
              <p>
                By using the bridge, you acknowledge that you have read, understood, and agreed to these 
                terms. If you do not agree with any part of these terms, you should refrain from using the bridge.
              </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FX_Bridge;
