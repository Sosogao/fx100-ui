import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";

const TPSL = ({ className }: { className?: string }) => {
  const [isTPSLOpen, setIsTPSLOpen] = useState(false);
  const [tp, setTp] = useState(0);
  const [sl, setSl] = useState(0);

  const title = useMemo(() => {
    let str = "";
    if (tp > 0) {
      str += `TP ${tp.toFixed(2)}`;
    }
    if (sl > 0) {
      if (str) {
        str += " / ";
      }
      str += `SL ${sl.toFixed(2)}`;
    }
    return str || "TP / SL";
  }, [tp, sl]);

  return (
    <div className={className}>
      <div
        className="cursor-pointer w-full px-2 py-1.5 bg-secondary flex items-center justify-between border border-border rounded text-[11px]"
        onClick={() => setIsTPSLOpen(!isTPSLOpen)}
      >
        {title} · {isTPSLOpen ? "On" : "Off"}
        <ChevronDown
          className={`w-2.5 h-2.5 transition-transform duration-300 flex-shrink-0 ${
            isTPSLOpen ? "rotate-180" : ""
          }`}
        />
      </div>
      {isTPSLOpen && (
        <div className="mt-1">
          <div className="flex items-center gap-2 bg-secondary rounded px-1.5">
            <label className="text-[11px] text-muted-foreground block">
              TP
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
            <label className="text-[11px] text-muted-foreground block">
              SL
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
      )}
    </div>
  );
};

export default TPSL;
