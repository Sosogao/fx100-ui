import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PositionItem } from "@/components/trade/types";
import { useState } from "react";

interface PositionLeverageDialogProps {
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  position: PositionItem;
}

const PositionLeverageDialog = ({
  onOpenChange,
  onConfirm,
  position,
}: PositionLeverageDialogProps) => {
  const [leverage, setLeverage] = useState(position.leverage);

  const handleConfirm = () => {
    onConfirm();
    onOpenChange(false);
  };

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border border-border-prominent rounded-lg p-0 max-w-[400px] w-[95vw]">
        {/* Header */}
        <DialogHeader className="p-4 pb-0">
          <div className="flex items-center">
            <DialogTitle className="text-base font-semibold">
              Adjust Leverage·ETH
              <br />
              <span className="text-[11px] text-muted-foreground">
                Fine-tune margin or release collateral
              </span>
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="p-4 space-y-4 pt-0">
          {/* Confirmation Message */}
          <div className="flex text-center justify-between">
            <span
              className={`px-2 py-0.5 rounded text-[9px] font-medium ${
                position.side === "Long"
                  ? "bg-green-900/80 text-green-400"
                  : "bg-red-900/80 text-red-400"
              }`}
            >
              {position.leverage}x
            </span>
            <p className="text-[11px] text-muted-foreground">
              <span
                className={`px-2 py-0.5 rounded text-[9px] font-medium ${
                  position.side === "Long"
                    ? "bg-green-900/80 text-green-400"
                    : "bg-red-900/80 text-red-400"
                }`}
              >
                {leverage}x
              </span>
            </p>
          </div>
          <div className="relative">
            <input
              type="range"
              min="1"
              max={25}
              value={leverage}
              onChange={(e) => setLeverage(Number(e.target.value))}
              className="w-full h-1 bg-secondary rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-foreground"
            />
          </div>
          <div className="mt-1.5 space-y-1.5">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-muted-foreground">Margin Used</span>
              <span>32.99 USDC</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-muted-foreground">Fee</span>
              <span>0.05% (0.16 USDC)</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-muted-foreground">Leverage unchanged.</span>
            </div>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full py-3 rounded text-[12px] font-semibold transition-colors bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10"
          >
            Confirm Leverage
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PositionLeverageDialog;
