import { useState } from "react";

const MAX_LEVERAGE = 25;

const LeverageInput = ({ className }: { className?: string }) => {
  const [leverage, setLeverage] = useState(10);
  return (
    <div className={className}>
      <div className="flex justify-between items-center">
        <label className="text-[10px] text-muted-foreground block">
          Leverage
        </label>
        <div className="flex justify-between items-center">
          <div className="relative w-16">
            <input
              type="number"
              min="1"
              max={MAX_LEVERAGE}
              value={leverage}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val >= 1 && val <= MAX_LEVERAGE) {
                  setLeverage(val);
                }
              }}
              className="w-full px-2 py-1.5 pr-3 bg-secondary border border-border rounded text-[11px] text-left focus:outline-none focus:ring-1 focus:ring-primary transition-all"
              placeholder={`1-${MAX_LEVERAGE}`}
            />
            <span className="absolute right-[6px] top-1/2 -translate-y-1/2 text-[11px] text-muted-foreground pointer-events-none">
              x
            </span>
          </div>
        </div>
      </div>
      <div className="relative">
        <input
          type="range"
          min="1"
          max={MAX_LEVERAGE}
          value={leverage}
          onChange={(e) => setLeverage(Number(e.target.value))}
          className="w-full h-1 bg-secondary rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-foreground"
        />
      </div>
    </div>
  );
};

export default LeverageInput;
