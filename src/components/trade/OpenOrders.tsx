import { getAssetIcon } from "@/components/trade/utils";

export interface OpenOrderItem {
  time: string;
  type: string;
  coin: string;
  dir: string;
  size: string;
  val: string;
  trig: string;
  ro: string;
  cond: string;
  status: string;
}

const OpenOrders = ({ openOrders }: { openOrders: OpenOrderItem[] }) => {
  return (
    <table className="w-full min-w-[600px]">
      <thead className="bg-secondary">
        <tr className="border-b border-border">
          {[
            "TIME",
            "TYPE",
            "COIN",
            "DIRECTION",
            "SIZE",
            "ORDER VALUE",
            "TRIGGER PRICE",
            "REDUCE ONLY",
            "TRIGGER",
            "STATUS",
            "CANCEL",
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
        {openOrders.map((data, idx) => (
          <tr
            key={idx}
            className="border-t border-border hover:bg-secondary/50"
          >
            <td className="py-2 px-3 text-[10px]">{data.time}</td>
            <td className="py-2 px-3 text-[10px] text-right">{data.type}</td>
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
            <td className="py-2 px-3 text-[10px] text-right">
              <span
                className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-medium ${
                  data.dir.toLowerCase() === "long"
                    ? "bg-green-900/80 text-green-400"
                    : "bg-red-900/80 text-red-400"
                }`}
              >
                {data.dir.toUpperCase()}
              </span>
            </td>
            <td
              className={`py-2 px-3 text-[10px] text-right ${
                data.dir.toLowerCase() === "long"
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {data.size}
            </td>
            <td className="py-2 px-3 text-[10px] text-right">{data.val}</td>
            <td className="py-2 px-3 text-[10px] text-right">{data.trig}</td>
            <td className="py-2 px-3 text-[10px] text-right">{data.ro}</td>
            <td className="py-2 px-3 text-[10px] text-right">{data.cond}</td>
            <td className="py-2 px-3 text-[10px] text-right">{data.status}</td>
            <td className="py-2 px-3 text-right">
              <button className="px-2 py-1 bg-secondary text-[9px] rounded hover:bg-muted font-medium">
                Cancel
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default OpenOrders;
