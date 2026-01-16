import { getAssetIcon } from "@/components/trade/utils";
import { MoveUpRight } from "lucide-react";

export interface TradeHistoryItem {
  time: string;
  tx: string;
  coin: string;
  dir: string;
  price: string;
  size: string;
  val: string;
  fee: string;
  pnl: string;
}

const TradeHistory = ({
  tradeHistory,
}: {
  tradeHistory: TradeHistoryItem[];
}) => {
  return (
    <table className="w-full min-w-[600px]">
      <thead className="bg-secondary">
        <tr className="border-b border-border">
          {[
            "TIME",
            "COIN",
            "DIRECTION",
            "PRICE",
            "SIZE",
            "TRADE VALUE",
            "FEE",
            "CLOSED PNL",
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
        {tradeHistory.map((data, idx) => (
          <tr
            key={idx}
            className="border-t border-border hover:bg-secondary/50"
          >
            <td className="py-2 px-3 text-[10px] flex items-center gap-1">
              {data.time} <MoveUpRight className="w-2 h-2 text-green-400" />
            </td>
            <td className="py-2 px-3 text-[10px] text-right">
              <span className="flex items-center justify-end gap-1.5">
                <img
                  src={getAssetIcon(data.coin)}
                  alt={data.coin}
                  className="w-3 h-3 rounded-full"
                />
                {data.coin}
              </span>
            </td>
            <td className="py-2 px-3 text-[10px] text-right">
              <span
                className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-medium ${
                  data.dir.toLowerCase().includes("long")
                    ? "bg-green-900/80 text-green-400"
                    : "bg-red-900/80 text-red-400"
                }`}
              >
                {data.dir}
              </span>
            </td>
            <td className="py-2 px-3 text-[10px] text-right">{data.price}</td>
            <td className="py-2 px-3 text-[10px] text-right">
              <div
                className={
                  data.dir.toLowerCase().includes("long")
                    ? "positive"
                    : "negative"
                }
              >
                {data.size}
              </div>
            </td>
            <td className="py-2 px-3 text-[10px] text-right">{data.val}</td>
            <td className="py-2 px-3 text-[10px] text-right">{data.fee}</td>
            <td
              className={`py-2 px-3 text-[10px] text-right ${
                data.pnl.includes("-") ? "negative" : "positive"
              }`}
            >
              {data.pnl}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TradeHistory;
