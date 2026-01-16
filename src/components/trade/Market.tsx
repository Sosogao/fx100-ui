import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import LeverageInput from "@/components/trade/LeverageInput";
import Select from "@/components/trade/Select";
import TPSL from "@/components/trade/TPSL";
import { ChevronDown } from "lucide-react";

const Market = ({
  isOrderActive,
  handleOrderToggle,
  isShort,
}: {
  isOrderActive: boolean;
  handleOrderToggle: () => void;
  isShort: boolean;
}) => {
  const [isReduceOnly, setIsReduceOnly] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [slippage, setSlippage] = useState(0);
  const [isEditSlippage, setIsEditSlippage] = useState(false);
  return (
    <div>
      <div className="flex justify-between items-center mt-1.5">
        <label className="text-[10px] text-muted-foreground block">
          Available to Trade
        </label>
        <p className="text-[10px]">1,000.00 USDC</p>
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
          <Select
            options={["ETH", "USDC"].map((item) => ({
              label: item,
              value: item,
            }))}
          />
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

      {/* Leverage Slider */}
      {!isReduceOnly && <LeverageInput className="mt-1.5" />}

      <div className="flex justify-between items-center mt-1.5 text-[11px]">
        <label className="text-[10px] text-muted-foreground block mb-1">
          Reduce-only
        </label>
        <p className="font-medium text-green-400">0.1000 ETH</p>
        <Switch checked={isReduceOnly} onCheckedChange={setIsReduceOnly} />
      </div>

      {!isReduceOnly && <TPSL className="mt-1.5" />}

      {/* Button */}
      <div className="mt-1.5 pt-1.5 border-t border-border">
        <button
          onClick={handleOrderToggle}
          className={`w-full py-2.5 rounded text-[11px] font-medium transition-colors ${
            isShort
              ? "bg-background text-white border border-red-500 hover:bg-red-500/10"
              : "bg-background text-white border border-[#8dfac5] hover:bg-[#8dfac5]/10"
          }`}
        >
          {isShort ? "Place Sell / Short" : "Place Buy / Long"}
        </button>
      </div>

      {/* Trade Details */}
      <div className="mt-1.5 pt-1.5 border-t border-border">
        <h3
          className="text-[11px] font-bold mb-1.5 tracking-tight cursor-pointer flex items-center justify-between"
          onClick={() => setIsDetailsOpen(!isDetailsOpen)}
        >
          Trade Details
          <ChevronDown
            className={`w-2.5 h-2.5 transition-transform duration-300 flex-shrink-0 ${
              isDetailsOpen ? "rotate-180" : ""
            }`}
          />
        </h3>
        {isDetailsOpen && (
          <div className="space-y-1">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-muted-foreground">Order Value</span>
              <span className="font-medium">329.73 USDC</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-muted-foreground">Estimated Entry</span>
              <span className="font-medium">3,298.47</span>
            </div>
            <div className="flex justify-between items-center text-[9px]">
              <span className="text-muted-foreground">Price Impact</span>
              <span className="font-medium">0.00%</span>
            </div>
            <div className="flex justify-between items-center text-[10px] py-1">
              <span className="text-muted-foreground">Slippage</span>
              {isEditSlippage ? (
                <div>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="w-12 px-2 py-1.5 bg-secondary border border-border focus:outline-none rounded text-[10px] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    value={slippage}
                    onChange={(e) => setSlippage(Number(e.target.value))}
                    onBlur={() => setIsEditSlippage(false)}
                  />
                  <span className="text-[10px] text-muted-foreground ml-1">
                    %
                  </span>
                </div>
              ) : (
                <div
                  className="cursor-pointer border border-border rounded px-2 py-1"
                  onClick={() => setIsEditSlippage(true)}
                >
                  Est: 0.0032% · Max:{slippage}%
                </div>
              )}
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-muted-foreground">Liquidation</span>
              <span className="font-medium">3,596.34</span>
            </div>
            <div className="h-0.5 border-b border-border pb-0.5" />
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-muted-foreground">Fee</span>
              <span>0.05% (0.16 USDC)</span>
            </div>
            {isReduceOnly ? (
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-muted-foreground">Receive</span>
                <span>32.99 USDC</span>
              </div>
            ) : (
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-muted-foreground">Margin Used</span>
                <span>32.99 USDC</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Market;
