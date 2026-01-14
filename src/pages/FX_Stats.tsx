import FX_Header from "@/components/layout/FX_Header";
import Footer from "@/components/layout/Footer";

const FX_Stats = () => {
  const metrics = [
    { label: "fxUSD Reserve Asset Value", value: "$220,128,002.23" },
    { label: "fxUSD Supply", value: "$112,283,214.06" },
    { label: "fxSAVE APY", value: "12.12%" },
    { label: "fxSAVE TVL", value: "$94,877,874.51" },
    { label: "Total Earn TVL", value: "$137,218,995.99" },
    { label: "fETH Reserve Asset Value", value: "$6,213,103.04" },
    { label: "btcUSD Reserve Asset Value", value: "$95,225.68" },
    { label: "cvxUSD Reserve Asset Value", value: "$2,020,453.28" },
    { label: "rUSD Reserve Asset Value", value: "$2,138,262.75" },
    { label: "TVL in AAVE", value: "$128,732,850.09" },
    { label: "# of stETH in FX100", value: "31,230.35" },
    { label: "# of WBTC in FX100", value: "668.57" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <FX_Header />
      
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        <h1 className="text-xl font-bold mb-4 tracking-tight">STATS</h1>

        <div className="bg-card border border-border-prominent rounded p-4">
          <div className="mb-4">
            <span className="text-[11px] text-muted-foreground">Total Value Locked: </span>
            <span className="text-[11px] font-semibold text-foreground">$367,814,043.00</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {metrics.map((metric, idx) => (
              <div 
                key={idx} 
                className="bg-secondary border border-border rounded p-3 hover:bg-muted transition-colors"
              >
                <div className="text-[10px] text-muted-foreground mb-1.5">{metric.label}</div>
                <div className="text-lg font-bold text-foreground">{metric.value}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FX_Stats;
