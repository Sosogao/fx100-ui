import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChevronLeft } from "lucide-react";

interface ClosePositionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

const ClosePositionDialog = ({
  open,
  onOpenChange,
  onConfirm,
}: ClosePositionDialogProps) => {
  const handleConfirm = () => {
    onConfirm();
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
            <DialogTitle className="text-base font-semibold">
              Close Position
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="p-4 space-y-6">
          {/* Confirmation Message */}
          <p className="text-sm text-muted-foreground text-center py-4">
            Are you sure you want to close your position?
          </p>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => onOpenChange(false)}
              className="flex-1 py-3 rounded text-[12px] font-semibold transition-colors bg-background text-white border border-red-500 hover:bg-red-500/10"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 py-3 rounded text-[12px] font-semibold transition-colors bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10"
            >
              Close Position
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ClosePositionDialog;
