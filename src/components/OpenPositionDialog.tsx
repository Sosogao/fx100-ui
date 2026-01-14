import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ChevronLeft, Info } from "lucide-react";
import ethIcon from "@/assets/ic_eth.svg";
import odosIcon from "@/assets/ic_odos.webp";

interface OpenPositionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: () => void;
  depositAsset: string;
  depositIcon: string;
}

const OpenPositionDialog = ({ 
  open, 
  onOpenChange, 
  onSubmit,
  depositAsset,
  depositIcon 
}: OpenPositionDialogProps) => {
  const handleSubmit = () => {
    onSubmit();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border border-border-prominent rounded-lg p-0 max-w-[400px] w-[95vw]">
        {/* Header */}
        <DialogHeader className="p-4 pb-0">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => onOpenChange(false)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <DialogTitle className="text-base font-semibold">Open a Position</DialogTitle>
          </div>
        </DialogHeader>

        <div className="p-4 space-y-4">
          {/* Deposit Box */}
          <div className="bg-secondary/50 border border-border rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[11px] text-muted-foreground">Deposit</span>
              <span className="text-[11px] text-muted-foreground">≈$1,684.17</span>
            </div>
            <div className="flex items-center gap-2">
              <img src={depositIcon} alt={depositAsset} className="w-6 h-6 rounded-full" />
              <span className="text-lg font-semibold">0.5 {depositAsset}</span>
            </div>
          </div>

          {/* Add to Position Box */}
          <div className="bg-secondary/50 border border-border rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[11px] text-muted-foreground">Add to Position</span>
              <span className="text-[11px] text-muted-foreground">≈$5,040.57</span>
            </div>
            <div className="flex items-center gap-2">
              <img src={ethIcon} alt="ETH" className="w-6 h-6 rounded-full" />
              <span className="text-lg font-semibold">1.496455369803989911 ETH</span>
            </div>
          </div>

          {/* Position Details */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-muted-foreground">Position Size</span>
              <span className="font-medium">$0 -&gt; $5,040.57</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-muted-foreground">Position Leverage</span>
              <span className="font-medium">3.02</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-muted-foreground flex items-center gap-1">
                Liquidation Brake
                <Info className="w-3 h-3 text-muted-foreground/60" />
              </span>
              <span className="font-medium">$0 -&gt; $2,567.6</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-muted-foreground">Execution Price</span>
              <span className="font-medium">$3,367.86</span>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border" />

          {/* Route & Fees */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-muted-foreground">Route</span>
              <div className="flex items-center gap-1.5">
                <img src={odosIcon} alt="Odos" className="w-4 h-4 rounded-full" />
                <span className="font-medium">Odos</span>
              </div>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-muted-foreground">Fee</span>
              <span className="font-medium">$15.16 (0.3%)</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-muted-foreground">Slippage (Recommended)</span>
              <span className="font-medium">0.3%</span>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            onClick={handleSubmit}
            className="w-full py-3 rounded text-[12px] font-semibold transition-colors bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10"
          >
            Submit Transaction
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OpenPositionDialog;
