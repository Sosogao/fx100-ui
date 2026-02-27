import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Info } from "lucide-react";
import { RiskWarningDialog } from "@/components/RiskWarningDialog";
import fxLogo from "@/assets/fx-logo-header.svg";
import binanceLogo from "@/assets/wallet-binance.png";
import rabbyLogo from "@/assets/wallet-rabby.webp";
import walletConnectLogo from "@/assets/wallet-walletconnect.png";
import coinbaseLogo from "@/assets/wallet-coinbase.webp";
import trezorLogo from "@/assets/wallet-trezor.png";
import ledgerLogo from "@/assets/wallet-ledger.png";

interface WalletConnectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const wallets = [
  { name: "Binance Wallet", bgColor: "bg-yellow-500/20", logo: binanceLogo },
  { name: "Rabby Wallet", bgColor: "bg-blue-500/20", logo: rabbyLogo },
  { name: "WalletConnect", bgColor: "bg-blue-400/20", logo: walletConnectLogo },
  { name: "Trezor", bgColor: "bg-gray-800/40", logo: trezorLogo },
  { name: "Coinbase Wallet", bgColor: "bg-blue-600/20", logo: coinbaseLogo },
  { name: "Ledger", bgColor: "bg-gray-900/40", logo: ledgerLogo },
];

export const WalletConnectDialog = ({ open, onOpenChange }: WalletConnectDialogProps) => {
  const [riskWarningOpen, setRiskWarningOpen] = useState(false);

  const handleWalletClick = () => {
    window.localStorage.setItem("fx_mock_wallet_address", "0x8E31F4A4D2b8E4fA90a4eE4Dcb0A19f2De2A1b21");
    window.localStorage.setItem("fx_mock_has_position", "1");
    window.dispatchEvent(new Event("fx-wallet-session-updated"));
    onOpenChange(false);
    setRiskWarningOpen(true);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] bg-card border border-border-prominent p-6">
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
          {/* Left Column */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center justify-center mb-2">
              <img src={fxLogo} alt="FX Logo" className="w-16 h-16" />
            </div>
            
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-left">
                Connect your wallet
              </DialogTitle>
            </DialogHeader>

            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Connecting your wallet is like "logging in" to Web3. Select your wallet from the options to get started.
            </p>

            <button className="flex items-center gap-2 text-[11px] text-blue-500 hover:text-blue-400 transition-colors justify-start font-medium">
              I don't have a wallet
              <Info className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right Column - Wallet Options */}
          <div className="flex flex-col">
            <div className="mb-4">
              <h3 className="text-base font-semibold">Available Wallets (6)</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {wallets.map((wallet) => (
                <button
                  key={wallet.name}
                  onClick={handleWalletClick}
                  className="flex items-center gap-3 p-3.5 bg-background/50 border border-border hover:border-[#8dfac5] rounded-lg hover:bg-background transition-all duration-200 text-left group"
                >
                  <div className={`w-12 h-12 rounded-xl ${wallet.bgColor} flex items-center justify-center flex-shrink-0 border border-border`}>
                    <img src={wallet.logo} alt={wallet.name} className="w-8 h-8 object-contain" />
                  </div>
                  <span className="text-sm font-medium group-hover:text-[#8dfac5] transition-colors">
                    {wallet.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
    <RiskWarningDialog open={riskWarningOpen} onOpenChange={setRiskWarningOpen} />
    </>
  );
};
