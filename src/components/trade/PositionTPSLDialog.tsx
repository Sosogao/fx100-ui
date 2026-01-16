import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PositionItem } from "@/components/trade/types";
import { useState } from "react";

interface PositionTPSLDialogProps {
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  position: PositionItem;
}

const PositionTPSLDialog = ({
  onOpenChange,
  onConfirm,
  position,
}: PositionTPSLDialogProps) => {
  const [tp, setTp] = useState(0);
  const [sl, setSl] = useState(0);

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
              TP/SL for ETH
              <br />
              <span className="text-[11px] text-muted-foreground">
                Trigger then market-execute at Oracle ± Impact
              </span>
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="p-4 space-y-4 pt-0">
          {/* Confirmation Message */}
          <div className="flex text-center justify-between">
            <span
              className={`px-1 py-0.5 rounded text-[9px] font-medium ${
                position.side === "Long"
                  ? "bg-green-900/80 text-green-400"
                  : "bg-red-900/80 text-red-400"
              }`}
            >
              {position.side}
            </span>
            <p className="text-[11px] text-muted-foreground">
              TP/SL locked to reduce-only direction
            </p>
          </div>
          <div className="mt-1.5">
            <label className="text-[10px] text-muted-foreground block mb-1">
              Size
            </label>
            <div className="relative flex justify-between bg-secondary items-center rounded">
              <input
                type="number"
                placeholder="0.00"
                className="w-full px-2 py-1.5 bg-secondary border border-border focus:outline-none rounded text-[11px] pr-20 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <span className="text-[11px] text-muted-foreground mr-1.5">
                ETH
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              {[25, 50, 75, 100].map((item) => (
                <button
                  key={item}
                  className="h-5 px-2 text-[9px] bg-accent text-accent-foreground hover:bg-accent/50 border rounded font-medium transition-colors"
                >
                  {item === 100 ? "Max" : `${item}%`}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-1">
            <div className="flex items-center gap-2 bg-secondary rounded px-1.5">
              <label className="text-[11px] shrink-0 text-muted-foreground block">
                Take Profit Price
              </label>
              <input
                type="number"
                placeholder="0.00"
                className="w-full text-end py-1.5 bg-secondary border border-border focus:outline-none rounded text-[11px] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                value={tp}
                onChange={(e) => setTp(Number(e.target.value))}
              />
              <div className="text-[11px] text-green-400 border-l border-white/10 pl-2">
                32.3%
              </div>
            </div>

            <div className="flex items-center gap-2 bg-secondary rounded px-1.5 mt-1">
              <label className="text-[11px] shrink-0 text-muted-foreground block">
                Stop Loss Price
              </label>
              <input
                type="number"
                placeholder="0.00"
                className="w-full text-end py-1.5 bg-secondary border border-border focus:outline-none rounded text-[11px] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                value={sl}
                onChange={(e) => setSl(Number(e.target.value))}
              />
              <div className="text-[11px] text-red-400 border-l border-white/10 pl-2">
                -59.3%
              </div>
            </div>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full py-3 rounded text-[12px] font-semibold transition-colors bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10"
          >
            Confirm TP/SL
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PositionTPSLDialog;
