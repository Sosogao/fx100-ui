import { ReactNode, useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Medal, Search, Trophy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Footer from "@/components/layout/Footer";
import {
  leaderboardRecords,
  leaderboardRounds,
  type LeaderboardSortMetric,
  type LeaderboardTimeframe,
} from "@/data/leaderboard";

interface LeaderboardViewProps {
  header: ReactNode;
}

interface LeaderboardRow {
  wallet: string;
  displayName?: string;
  accountValue: number;
  pnl: number;
  volume: number;
  roi: number;
  trades: number;
  rank: number;
}

interface WalletSessionState {
  walletAddress: string | null;
  hasOpenPosition: boolean;
}

type DisplayRow = LeaderboardRow & { isPinned?: boolean };

const timeframeOptions: Array<{ value: LeaderboardTimeframe; label: string }> = [
  { value: "24H", label: "24 Hours" },
  { value: "7D", label: "7 Days" },
  { value: "30D", label: "30 Days" },
  { value: "ALL", label: "All Time" },
];

const sortOptions: Array<{ value: LeaderboardSortMetric; label: string }> = [
  { value: "pnl", label: "Rank by PnL" },
  { value: "roi", label: "Rank by ROI" },
  { value: "volume", label: "Rank by Volume" },
];

const rowsPerPageOptions = [10, 25, 50, 100];

const timeframeCutoffMs: Partial<Record<LeaderboardTimeframe, number>> = {
  "24H": 24 * 60 * 60 * 1000,
  "7D": 7 * 24 * 60 * 60 * 1000,
  "30D": 30 * 24 * 60 * 60 * 1000,
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

const formatPercent = (value: number) => `${value.toFixed(2)}%`;

const getMetricColor = (value: number) => {
  if (value > 0) return "positive";
  if (value < 0) return "negative";
  return "neutral";
};

const getMedalColor = (rank: number) => {
  if (rank === 1) return "text-yellow-400";
  if (rank === 2) return "text-slate-300";
  return "text-amber-600";
};

const shortenAddress = (address: string) => {
  if (address.length <= 12) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

const readWalletSession = (): WalletSessionState => {
  if (typeof window === "undefined") {
    return { walletAddress: null, hasOpenPosition: false };
  }

  return {
    walletAddress: window.localStorage.getItem("fx_mock_wallet_address"),
    hasOpenPosition: window.localStorage.getItem("fx_mock_has_position") === "1",
  };
};

const LeaderboardView = ({ header }: LeaderboardViewProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [timeframe, setTimeframe] = useState<LeaderboardTimeframe>("30D");
  const [selectedRound, setSelectedRound] = useState<string>("ALL");
  const [sortMetric, setSortMetric] = useState<LeaderboardSortMetric>("pnl");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [page, setPage] = useState(1);
  const [walletSession, setWalletSession] = useState<WalletSessionState>(() => readWalletSession());

  useEffect(() => {
    const syncSession = () => setWalletSession(readWalletSession());
    window.addEventListener("storage", syncSession);
    window.addEventListener("focus", syncSession);
    window.addEventListener("fx-wallet-session-updated", syncSession as EventListener);

    return () => {
      window.removeEventListener("storage", syncSession);
      window.removeEventListener("focus", syncSession);
      window.removeEventListener("fx-wallet-session-updated", syncSession as EventListener);
    };
  }, []);

  const filteredRows = useMemo<LeaderboardRow[]>(() => {
    const now = Date.now();
    const cutoff = timeframeCutoffMs[timeframe];
    const lowerSearch = searchTerm.trim().toLowerCase();

    const records = leaderboardRecords.filter((record) => {
      if (selectedRound !== "ALL" && record.roundId !== selectedRound) {
        return false;
      }

      if (cutoff && now - new Date(record.timestamp).getTime() > cutoff) {
        return false;
      }

      if (!lowerSearch) {
        return true;
      }

      return (
        record.wallet.toLowerCase().includes(lowerSearch) ||
        record.displayName?.toLowerCase().includes(lowerSearch)
      );
    });

    const traderMap = new Map<string, Omit<LeaderboardRow, "rank"> & { latestTs: number }>();

    for (const record of records) {
      const ts = new Date(record.timestamp).getTime();
      const current = traderMap.get(record.wallet);

      if (!current) {
        traderMap.set(record.wallet, {
          wallet: record.wallet,
          displayName: record.displayName,
          accountValue: record.accountValue,
          pnl: record.pnl,
          volume: record.volume,
          roi: 0,
          trades: record.trades,
          latestTs: ts,
        });
        continue;
      }

      current.pnl += record.pnl;
      current.volume += record.volume;
      current.trades += record.trades;

      if (ts > current.latestTs) {
        current.latestTs = ts;
        current.accountValue = record.accountValue;
      }

      if (!current.displayName && record.displayName) {
        current.displayName = record.displayName;
      }
    }

    const traders = Array.from(traderMap.values()).map((trader) => {
      const roiBase = trader.accountValue - trader.pnl;
      const roi = roiBase > 0 ? (trader.pnl / roiBase) * 100 : 0;
      return { ...trader, roi };
    });

    traders.sort((a, b) => {
      const direction = sortDirection === "desc" ? 1 : -1;
      if (sortMetric === "pnl") return (b.pnl - a.pnl) * direction;
      if (sortMetric === "roi") return (b.roi - a.roi) * direction;
      return (b.volume - a.volume) * direction;
    });

    return traders.map(({ latestTs: _latestTs, ...trader }, index) => ({
      ...trader,
      rank: index + 1,
    }));
  }, [searchTerm, selectedRound, sortDirection, sortMetric, timeframe]);

  const onColumnSort = (metric: "pnl" | "roi") => {
    setPage(1);
    if (sortMetric === metric) {
      setSortDirection((prev) => (prev === "desc" ? "asc" : "desc"));
      return;
    }
    setSortMetric(metric);
    setSortDirection("desc");
  };

  const myPinnedRow = useMemo<DisplayRow | null>(() => {
    if (!walletSession.walletAddress || !walletSession.hasOpenPosition) {
      return null;
    }

    const myWallet = walletSession.walletAddress.toLowerCase();
    const existing = filteredRows.find((row) => row.wallet.toLowerCase() === myWallet);

    if (existing) {
      return {
        ...existing,
        displayName: existing.displayName || "You",
        isPinned: true,
      };
    }

    return {
      wallet: walletSession.walletAddress,
      displayName: "You",
      accountValue: 87450.12,
      pnl: -1280.44,
      roi: -1.44,
      volume: 2159345.22,
      trades: 324,
      rank: 210,
      isPinned: true,
    };
  }, [filteredRows, walletSession.hasOpenPosition, walletSession.walletAddress]);

  const rowsWithoutPinnedUser = useMemo(() => {
    if (!myPinnedRow) return filteredRows;
    const pinnedWallet = myPinnedRow.wallet.toLowerCase();
    return filteredRows.filter((row) => row.wallet.toLowerCase() !== pinnedWallet);
  }, [filteredRows, myPinnedRow]);

  const nonPinnedPageCount = Math.max(1, Math.ceil(rowsWithoutPinnedUser.length / rowsPerPage));
  const safePage = Math.min(page, nonPinnedPageCount);
  const startIndex = (safePage - 1) * rowsPerPage;
  const paginatedRows = rowsWithoutPinnedUser.slice(startIndex, startIndex + rowsPerPage);
  const displayRows: DisplayRow[] = myPinnedRow ? [myPinnedRow, ...paginatedRows] : paginatedRows;

  const summary = useMemo(() => {
    const participants = filteredRows.length;
    const totalVolume = filteredRows.reduce((acc, row) => acc + row.volume, 0);
    const totalTrades = filteredRows.reduce((acc, row) => acc + row.trades, 0);

    return {
      participants,
      totalVolume,
      totalTrades,
    };
  }, [filteredRows]);

  return (
    <div className="min-h-screen flex flex-col">
      {header}

      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight">LEADERBOARD</h1>
            <p className="text-[11px] text-muted-foreground mt-1">
              Competition + analytics view across timeframe and rounds.
            </p>
          </div>
          <div className="rounded border border-border-prominent px-3 py-2 bg-card flex items-center gap-2 text-[11px]">
            <Trophy className="h-4 w-4 positive" />
            <span>
              Current rank mode:{" "}
              <span className="font-semibold">
                {sortOptions.find((item) => item.value === sortMetric)?.label} ({sortDirection.toUpperCase()})
              </span>
            </span>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-2">
          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="text-[10px] text-muted-foreground">Participants</div>
            <div className="text-base font-semibold mt-1">{summary.participants}</div>
          </div>
          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="text-[10px] text-muted-foreground">Total Volume</div>
            <div className="text-base font-semibold mt-1">{formatCurrency(summary.totalVolume)}</div>
          </div>
          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="text-[10px] text-muted-foreground">Total Trades</div>
            <div className="text-base font-semibold mt-1">{summary.totalTrades.toLocaleString("en-US")}</div>
          </div>
        </div>

        <div className="bg-card border border-border-prominent rounded p-3 mb-4">
          <div className="relative mb-2">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setPage(1);
              }}
              placeholder="Search wallet or trader name"
              className="h-9 pl-8 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <Select
              value={sortMetric}
              onValueChange={(value: LeaderboardSortMetric) => {
                setSortMetric(value);
                setSortDirection("desc");
                setPage(1);
              }}
            >
              <SelectTrigger className="h-9 text-xs">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="text-xs">
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={timeframe}
              onValueChange={(value: LeaderboardTimeframe) => {
                setTimeframe(value);
                setPage(1);
              }}
            >
              <SelectTrigger className="h-9 text-xs">
                <SelectValue placeholder="Timeframe" />
              </SelectTrigger>
              <SelectContent>
                {timeframeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="text-xs">
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={selectedRound}
              onValueChange={(value) => {
                setSelectedRound(value);
                setPage(1);
              }}
            >
              <SelectTrigger className="h-9 text-xs">
                <SelectValue placeholder="Competition Round" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL" className="text-xs">
                  All Rounds
                </SelectItem>
                {leaderboardRounds.map((round) => (
                  <SelectItem key={round.id} value={round.id} className="text-xs">
                    {round.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="bg-card border border-border-prominent rounded overflow-hidden mb-4">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px]">
              <thead className="bg-secondary">
                <tr>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Rank</th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Trader</th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Account Value</th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">
                    <button
                      type="button"
                      onClick={() => onColumnSort("pnl")}
                      className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      <span>PnL</span>
                      {sortMetric === "pnl" ? (
                        sortDirection === "desc" ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />
                      ) : (
                        <ChevronDown className="h-3 w-3 opacity-40" />
                      )}
                    </button>
                  </th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">
                    <button
                      type="button"
                      onClick={() => onColumnSort("roi")}
                      className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      <span>ROI</span>
                      {sortMetric === "roi" ? (
                        sortDirection === "desc" ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />
                      ) : (
                        <ChevronDown className="h-3 w-3 opacity-40" />
                      )}
                    </button>
                  </th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Volume</th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Trades</th>
                </tr>
              </thead>
              <tbody>
                {displayRows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-xs text-muted-foreground">
                      No traders found for this filter set.
                    </td>
                  </tr>
                ) : (
                  displayRows.map((row) => (
                    <tr
                      key={`${row.wallet}-${row.isPinned ? "my-rank" : "rank"}`}
                      className={`border-t border-border transition-colors ${
                        row.isPinned ? "bg-blue-500/10 hover:bg-blue-500/15" : "hover:bg-secondary/40"
                      }`}
                    >
                      <td className="py-2 px-3 text-xs font-semibold">
                        <div className="flex items-center gap-1.5">
                          {row.rank <= 3 && !row.isPinned ? <Medal className={`h-4 w-4 ${getMedalColor(row.rank)}`} /> : null}
                          <span>#{row.rank}</span>
                        </div>
                      </td>
                      <td className="py-2 px-3 text-xs">
                        <div className="flex flex-col">
                          <span className="font-medium">{row.displayName || row.wallet}</span>
                          <span className="text-muted-foreground font-mono text-[10px]">
                            {row.isPinned ? shortenAddress(row.wallet) : row.wallet}
                          </span>
                        </div>
                      </td>
                      <td className="py-2 px-3 text-xs">{formatCurrency(row.accountValue)}</td>
                      <td className={`py-2 px-3 text-xs ${getMetricColor(row.pnl)}`}>{formatCurrency(row.pnl)}</td>
                      <td className={`py-2 px-3 text-xs ${getMetricColor(row.roi)}`}>{formatPercent(row.roi)}</td>
                      <td className="py-2 px-3 text-xs">{formatCurrency(row.volume)}</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">{row.trades}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-border px-3 py-2 flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-muted-foreground">Rows:</span>
              <Select
                value={String(rowsPerPage)}
                onValueChange={(value) => {
                  setRowsPerPage(Number(value));
                  setPage(1);
                }}
              >
                <SelectTrigger className="h-8 w-[84px] text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {rowsPerPageOptions.map((option) => (
                    <SelectItem key={option} value={String(option)} className="text-xs">
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] text-muted-foreground">
                {rowsWithoutPinnedUser.length === 0
                  ? 0
                  : startIndex + 1}-{Math.min(startIndex + rowsPerPage, rowsWithoutPinnedUser.length)} of {rowsWithoutPinnedUser.length}
              </span>
              <div className="flex items-center gap-1">
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 px-2 text-xs"
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  disabled={safePage <= 1}
                >
                  Prev
                </Button>
                <span className="text-[10px] text-muted-foreground min-w-[48px] text-center">
                  {safePage}/{nonPinnedPageCount}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 px-2 text-xs"
                  onClick={() => setPage((prev) => Math.min(nonPinnedPageCount, prev + 1))}
                  disabled={safePage >= nonPinnedPageCount}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border-prominent rounded p-3 text-[10px] text-muted-foreground leading-relaxed">
          Ranking formula focuses on competition fairness and performance tracking.
          PnL/ROI/Volume are aggregated in the chosen time window and optional competition round.
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LeaderboardView;
