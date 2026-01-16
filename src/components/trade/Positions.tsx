import { getAssetIcon } from "@/components/trade/utils";
import { useState } from "react";
import PositionCloseDialog from "@/components/trade/PositionCloseDialog";
import PositionReverseDialog from "@/components/trade/PositionReverseDialog";
import PositionTPSLDialog from "@/components/trade/PositionTPSLDialog";
import PositionLeverageDialog from "@/components/trade/PositionLeverageDialog";
import { PositionItem } from "@/components/trade/types";

const Positions = ({ positions }: { positions: PositionItem[] }) => {
  const [dialog, setDialog] = useState<
    "close" | "reverse" | "tp/sl" | "leverage" | null
  >(null);
  const [selectedPosition, setSelectedPosition] = useState<PositionItem | null>(
    null
  );

  return (
    <div>
      <table className="w-full min-w-[600px]">
        <thead className="bg-secondary">
          <tr className="border-b border-border">
            {[
              "COIN",
              "DIRECTION",
              "SIZE",
              "POSITION VALUE",
              "ENTRY PRICE",
              "ORACLE",
              "PNL (ROE%)",
              "LIQ. / PROT",
              "MARGIN USED",
              "FUNDING",
              "ACTIONS",
            ].map((item, index) => (
              <th
                className={`text-left py-2 px-3 text-[10px] font-medium text-muted-foreground ${
                  index === 0 ? "text-left" : "text-right"
                }`}
              >
                {item}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {positions.map((data, idx) => (
            <tr
              key={idx}
              className="border-t border-border hover:bg-secondary/50"
            >
              <td className="py-2 px-3 text-[10px] font-semibold">
                <span className="flex items-center gap-1.5">
                  <img
                    src={getAssetIcon(data.symbol)}
                    alt={data.symbol}
                    className="w-3 h-3 rounded-full"
                  />
                  {data.symbol}
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-[9px] font-medium ${
                      data.side === "Long"
                        ? "bg-green-900/80 text-green-400"
                        : "bg-red-900/80 text-red-400"
                    }`}
                  >
                    {data.leverage}x
                  </span>
                </span>
              </td>
              <td className="py-2 pl-3 pr-1 text-center">
                <span
                  className={`px-1 py-0.5 rounded text-[9px] font-medium ${
                    data.side === "Long"
                      ? "bg-green-900/80 text-green-400"
                      : "bg-red-900/80 text-red-400"
                  }`}
                >
                  {data.side}
                </span>
              </td>
              <td className="py-2 pl-3 pr-1 text-right ">
                <span
                  className={`px-1 py-0.5 rounded text-[9px] font-medium ${
                    data.side === "Long" ? "positive" : "negative"
                  }`}
                >
                  {data.amount.toFixed(4)} {data.symbol}
                </span>
              </td>
              <td className="py-2 pr-3 text-[10px] text-right tabular-nums">
                {data.positionValue.toFixed(2)}
              </td>
              <td className="py-2 px-3 text-[10px] text-right">
                {data.entryPrice.toFixed(2)}
              </td>
              <td className="py-2 px-3 text-[10px] text-right">
                {data.oracle.toFixed(2)}
              </td>
              <td className="py-2 px-3 text-[10px] text-right">
                <div className={data.pnl >= 0 ? "positive" : "negative"}>
                  {data.pnl >= 0 ? "+" : "-"}$
                  {data.pnl.toFixed(2).replace("-", "")}
                </div>
                <div
                  className={`text-[9px] ${
                    data.pnl >= 0 ? "positive" : "negative"
                  }`}
                >
                  ({data.pnlPercent >= 0 ? "+" : ""}
                  {data.pnlPercent.toFixed(2)}%)
                </div>
              </td>
              <td className="py-2 px-3 text-[10px] text-right">
                ${data.liqPrice.toFixed(2)}
              </td>
              <td className="py-2 px-3 text-[10px] text-right">
                ${data.marginUsed.toFixed(2)} (Isolated)
              </td>
              <td className="py-2 px-3 text-[10px] text-right">
                <div className={data.funding >= 0 ? "positive" : "negative"}>
                  {data.funding >= 0 ? "+" : "-"}$
                  {data.funding.toFixed(2).replace("-", "")}
                </div>
              </td>
              <td className="py-2 px-3 text-right">
                <div className="flex gap-1 justify-end">
                  <button
                    onClick={() => {
                      setSelectedPosition(data);
                      setDialog("close");
                    }}
                    className="px-2 py-1 bg-red-900/60 text-red-400 text-[9px] rounded hover:bg-red-900/80 font-medium"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setSelectedPosition(data);
                      setDialog("reverse");
                    }}
                    className="px-2 py-1 bg-secondary text-[9px] rounded hover:bg-muted font-medium"
                  >
                    Reverse
                  </button>
                  <button
                    onClick={() => {
                      setSelectedPosition(data);
                      setDialog("tp/sl");
                    }}
                    className="px-2 py-1 bg-secondary text-[9px] rounded hover:bg-muted font-medium"
                  >
                    TP/SL
                  </button>
                  <button
                    onClick={() => {
                      setSelectedPosition(data);
                      setDialog("leverage");
                    }}
                    className="px-2 py-1 bg-secondary text-[9px] rounded hover:bg-muted font-medium"
                  >
                    Leverage
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {dialog === "close" && !!selectedPosition && (
        <PositionCloseDialog
          onOpenChange={() => setDialog(null)}
          onConfirm={() => {}}
          position={selectedPosition}
        />
      )}
      {dialog === "reverse" && !!selectedPosition && (
        <PositionReverseDialog
          onOpenChange={() => setDialog(null)}
          onConfirm={() => {}}
          position={selectedPosition}
        />
      )}
      {dialog === "tp/sl" && !!selectedPosition && (
        <PositionTPSLDialog
          onOpenChange={() => setDialog(null)}
          onConfirm={() => {}}
          position={selectedPosition}
        />
      )}
      {dialog === "leverage" && !!selectedPosition && (
        <PositionLeverageDialog
          onOpenChange={() => setDialog(null)}
          onConfirm={() => {}}
          position={selectedPosition}
        />
      )}
    </div>
  );
};

export default Positions;
