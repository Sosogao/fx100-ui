import { getAssetIcon } from "@/components/trade/utils";

export interface FundingHistoryItem {
  time: "2026/1/9 10:00:00";
  coin: "ETH";
  size: "0.1000 ETH";
  side: "Long";
  pay: "-$0.0039";
  rate: "0.0013%";
}

const FundingHistory = ({
  fundingHistory,
}: {
  fundingHistory: FundingHistoryItem[];
}) => {
  return (
    <table className="w-full min-w-[600px]">
      <thead className="bg-secondary">
        <tr className="border-b border-border">
          {["TIME", "COIN", "SIZE", "POSITION SIDE", "PAYMENT", "RATE"].map(
            (item, index) => (
              <th
                className={`text-left py-2 px-3 text-[10px] font-medium text-muted-foreground ${
                  index === 0 ? "text-left" : "text-right"
                }`}
              >
                {item}
              </th>
            )
          )}
        </tr>
      </thead>
      <tbody>
        {fundingHistory.map((data, idx) => (
          <tr
            key={idx}
            className="border-t border-border hover:bg-secondary/50"
          >
            <td className="py-2 px-3 text-[10px]">{data.time}</td>
            <td className="py-2 px-3 text-[10px] font-semibold text-right">
              <span className="flex items-center justify-end gap-1.5">
                <img
                  src={getAssetIcon(data.coin)}
                  alt={data.coin}
                  className="w-3 h-3 rounded-full"
                />
                {data.coin}
              </span>
            </td>
            <td className="py-2 px-3 text-[10px] text-right">{data.size}</td>
            <td className="py-2 px-3 text-[10px] text-right">
              <span
                className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-medium ${
                  data.side.toLowerCase().includes("long")
                    ? "bg-green-900/80 text-green-400"
                    : "bg-red-900/80 text-red-400"
                }`}
              >
                {data.side.toUpperCase()}
              </span>
            </td>
            <td
              className={`py-2 px-3 text-[10px] text-right ${
                data.pay.includes("-") ? "negative" : "positive"
              }`}
            >
              {data.pay}
            </td>
            <td className="py-2 px-3 text-[10px] text-right">{data.rate}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default FundingHistory;
