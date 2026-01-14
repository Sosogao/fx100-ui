import { Dialog, DialogContent } from "@/components/ui/dialog";
import { AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface RiskWarningDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const RiskWarningDialog = ({ open, onOpenChange }: RiskWarningDialogProps) => {
  const navigate = useNavigate();

  const handleFxSaveClick = () => {
    onOpenChange(false);
    navigate("/fx-save");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] bg-card border border-border-prominent p-6">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-full border-2 border-destructive/30 flex items-center justify-center bg-destructive/10">
                <AlertTriangle className="w-8 h-8 text-destructive" />
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h2 className="text-xl font-bold text-foreground">
                  Your USDT Holdings Are At Risk
                </h2>
                <div className="px-3 py-1 bg-destructive/15 border border-destructive/30 rounded-md">
                  <span className="text-destructive text-sm font-semibold">$2,268.9 Exposed</span>
                </div>
              </div>
              
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                You're holding 2,268.9 USDT with banking counterparty risk and zero yield. Missing out on $73.74/year in fxUSD rewards. You can earn extra rewards by depositing funds in fxSAVE.
              </p>
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <button
              onClick={() => onOpenChange(false)}
              className="px-5 py-2.5 bg-background text-white border border-destructive hover:bg-destructive/10 rounded-lg transition-colors text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => onOpenChange(false)}
              className="px-5 py-2.5 bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded-lg transition-colors text-sm font-medium"
            >
              Connect Wallet
            </button>
            <button
              onClick={handleFxSaveClick}
              className="px-5 py-2.5 bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10 rounded-lg transition-colors text-sm font-medium"
            >
              Deposit in fxSAVE
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
