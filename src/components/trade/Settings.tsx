import { useState } from "react";
import { Settings as SettingsIcon } from "lucide-react";

const Settings = () => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [slippageTolerance, setSlippageTolerance] = useState("auto");
  const [routeSelection, setRouteSelection] = useState(false);
  return (
    <div className="flex justify-end items-center">
      <div className="flex items-center gap-1.5 relative">
        <button
          onClick={() => setSettingsOpen(!settingsOpen)}
          className="p-1.5 bg-primary border border-border rounded hover:opacity-90 transition-colors"
          title="Settings"
        >
          <SettingsIcon className="w-3 h-3" />
        </button>

        {/* Settings Dropdown */}
        {settingsOpen && (
          <div className="absolute top-full right-0 mt-2 w-72 bg-card border border-border rounded-lg shadow-lg z-50 animate-fade-in origin-top">
            <div className="p-3">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-[11px] font-semibold tracking-tight">
                  Settings
                </h2>
                <button
                  onClick={() => setSettingsOpen(false)}
                  className="p-0.5 hover:bg-primary rounded transition-colors"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Slippage Tolerance */}
              <div className="mb-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-medium">
                    Slippage tolerance
                  </span>
                  <span className="text-[10px] font-semibold">
                    {slippageTolerance === "auto" ? "0.3%" : slippageTolerance}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  <button
                    onClick={() => setSlippageTolerance("auto")}
                    className={`py-1.5 rounded text-[10px] font-medium transition-colors ${
                      slippageTolerance === "auto"
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/50 text-muted-foreground hover:bg-primary"
                    }`}
                  >
                    Auto
                  </button>
                  <button
                    onClick={() => setSlippageTolerance("0.1%")}
                    className={`py-1.5 rounded text-[10px] font-medium transition-colors ${
                      slippageTolerance === "0.1%"
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/50 text-muted-foreground hover:bg-primary"
                    }`}
                  >
                    0.1%
                  </button>
                  <button
                    onClick={() => setSlippageTolerance("0.5%")}
                    className={`py-1.5 rounded text-[10px] font-medium transition-colors ${
                      slippageTolerance === "0.5%"
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/50 text-muted-foreground hover:bg-primary"
                    }`}
                  >
                    0.5%
                  </button>
                  <button
                    onClick={() => setSlippageTolerance("1%")}
                    className={`py-1.5 rounded text-[10px] font-medium transition-colors ${
                      slippageTolerance === "1%"
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/50 text-muted-foreground hover:bg-primary"
                    }`}
                  >
                    1%
                  </button>
                  <button
                    onClick={() => setSlippageTolerance("custom")}
                    className={`py-1.5 rounded text-[10px] font-medium transition-colors ${
                      slippageTolerance === "custom"
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/50 text-muted-foreground hover:bg-primary"
                    }`}
                  >
                    Custom
                  </button>
                </div>
              </div>

              {/* Route Selection */}
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-medium">Route Selection</span>
                <button
                  onClick={() => setRouteSelection(!routeSelection)}
                  className={`relative w-9 h-5 rounded-full transition-colors ${
                    routeSelection ? "bg-primary" : "bg-secondary"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-4 h-4 bg-foreground rounded-full transition-transform ${
                      routeSelection ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
