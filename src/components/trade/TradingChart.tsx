import { useEffect, useRef, useState } from "react";
import { getAssetIcon } from "@/components/trade/utils";
import { assetsAtom, assetAtom, assetSymbolAtom } from "@/state";
import { useAtom } from "jotai";

const TradingChart = () => {
  const assetDropdownRef = useRef<HTMLDivElement>(null);
  const [assetDropdownOpen, setAssetDropdownOpen] = useState(false);
  const [assetSearchTerm, setAssetSearchTerm] = useState("");
  const [assetFilter, setAssetFilter] = useState<"favorites" | "all">("all");
  const [assets] = useAtom(assetsAtom);
  const [_, setAssetSymbol] = useAtom(assetSymbolAtom);
  const [selectedAsset] = useAtom(assetAtom);

  // Click outside to close asset dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        assetDropdownRef.current &&
        !assetDropdownRef.current.contains(event.target as Node)
      ) {
        setAssetDropdownOpen(false);
      }
    };

    if (assetDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [assetDropdownOpen]);

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.symbol.toLowerCase().includes(assetSearchTerm.toLowerCase()) ||
      asset.name.toLowerCase().includes(assetSearchTerm.toLowerCase());
    const matchesFilter =
      assetFilter === "all" ||
      (assetFilter === "favorites" && asset.isFavorite);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="bg-card border border-border-prominent rounded h-[380px] md:h-[440px] lg:h-[520px] flex flex-col order-2 lg:order-1 overflow-visible">
      {/* Chart Navigation */}
      <div className="p-2 border-b border-border flex flex-col md:flex-row justify-between gap-2 relative z-10">
        <div className="relative" ref={assetDropdownRef}>
          <button
            onClick={() => setAssetDropdownOpen(!assetDropdownOpen)}
            className="flex items-center gap-1.5 px-2 py-1.5 bg-primary border border-border-prominent rounded hover:opacity-90 transition-all duration-200 text-[11px] w-[120px]"
          >
            <img
              src={getAssetIcon(selectedAsset.symbol)}
              alt={selectedAsset.symbol}
              className="w-5 h-5 rounded-full flex-shrink-0"
            />
            <div className="text-left flex-1 min-w-0">
              <div className="font-semibold">{selectedAsset.symbol}/USD</div>
              <div className="text-[10px] text-muted-foreground truncate">
                {selectedAsset.name}
              </div>
            </div>
            <svg
              className={`w-2.5 h-2.5 transition-transform duration-300 flex-shrink-0 ${
                assetDropdownOpen ? "rotate-180" : ""
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {/* Asset Dropdown */}
          {assetDropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-full md:w-[520px] bg-card border border-border rounded-lg shadow-lg z-50 max-h-[60vh] overflow-auto md:overflow-hidden animate-fade-in origin-top">
              <div className="p-3 space-y-2">
                <div className="flex gap-1">
                  <button
                    onClick={() => setAssetFilter("all")}
                    className={`px-2.5 py-1 text-[10px] rounded transition-colors font-medium ${
                      assetFilter === "all"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-primary"
                    }`}
                  >
                    All markets
                  </button>
                  <button
                    onClick={() => setAssetFilter("favorites")}
                    className={`px-2.5 py-1 text-[10px] rounded transition-colors font-medium ${
                      assetFilter === "favorites"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-primary"
                    }`}
                  >
                    Favorites
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Search"
                  value={assetSearchTerm}
                  onChange={(e) => setAssetSearchTerm(e.target.value)}
                  className="w-full px-2.5 py-1 bg-secondary border border-border rounded text-[10px]"
                />
              </div>
              <div className="border-t border-border">
                <div className="px-3 py-1.5 text-[9px] text-muted-foreground font-medium bg-secondary">
                  <div className="grid grid-cols-[110px_95px_90px_135px] gap-x-[14px] items-center">
                    <span>ASSETS</span>
                    <span className="text-right">LAST PRICE</span>
                    <span className="text-right">24H CHANGE</span>
                    <span className="text-right">24H VOL(USDT)</span>
                  </div>
                </div>
                <div>
                  {filteredAssets.length > 0 ? (
                    filteredAssets.map((asset) => (
                      <button
                        key={asset.symbol}
                        onClick={() => {
                          setAssetSymbol(asset.symbol);
                          setAssetDropdownOpen(false);
                          setAssetSearchTerm("");
                        }}
                        className={`block w-full px-3 py-1.5 hover:bg-primary/50 transition-colors text-[10px] ${
                          selectedAsset.symbol === asset.symbol
                            ? "bg-primary/50"
                            : "bg-card"
                        }`}
                      >
                        <div className="grid grid-cols-[110px_95px_90px_135px] gap-x-[14px] items-center">
                          <div className="flex items-center gap-1.5">
                            <img
                              src={getAssetIcon(asset.symbol)}
                              alt={asset.symbol}
                              className="w-4 h-4 rounded-full"
                            />
                            <span className="font-semibold">
                              {asset.symbol}/USD
                            </span>
                            <span className="text-[9px] bg-secondary px-1 py-0.5 rounded">
                              {asset.leverage}
                            </span>
                          </div>
                          <span className="text-right tabular-nums">
                            {asset.price.toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </span>
                          <span
                            className={`text-right tabular-nums ${
                              asset.change >= 0 ? "positive" : "negative"
                            }`}
                          >
                            {asset.change >= 0 ? "+" : ""}
                            {asset.change.toFixed(2)}%
                          </span>
                          <span className="text-muted-foreground text-right tabular-nums">
                            {asset.volume.toLocaleString("en-US", {
                              maximumFractionDigits: 0,
                            })}
                          </span>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="px-3 py-8 text-center text-[10px] text-muted-foreground">
                      No assets found
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-[10px]">
          <div>
            <div className="text-muted-foreground mb-0.5">Oracle Price</div>
            <div className="font-semibold">
              {Intl.NumberFormat("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }).format(selectedAsset.price)}
            </div>
          </div>
          <div>
            <div className="text-muted-foreground mb-0.5">24h Change</div>
            <div className="font-semibold">-2.14%</div>
          </div>
          <div>
            <div className="text-muted-foreground mb-0.5">24h Volume</div>
            <div className="font-semibold">708.83M</div>
          </div>
          <div>
            <div className="text-muted-foreground mb-0.5">Open Interest</div>
            <div className="font-semibold">$1.58B / $1.48B</div>
          </div>
          <div>
            <div className="text-muted-foreground mb-0.5">Funding</div>
            <div className="font-semibold">0.0013%</div>
          </div>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="flex-1 flex items-center justify-center text-muted-foreground">
        Trading chart would go here
      </div>
    </div>
  );
};

export default TradingChart;
