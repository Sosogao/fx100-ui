import { ReactNode, useMemo, useState } from "react";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BadgeDollarSign, Clock3, ShieldCheck, Wallet } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface EpochInfo {
  id: string;
  project: string;
  startAt: string;
  endAt: string;
  projectApr: number;
  navStart: number;
  navNow: number;
}

interface PendingWithdraw {
  amount: number;
  requestedAt: string;
  claimableAt: string;
  expectedUsdc: number;
  expectedFxSave: number;
}

interface LPVaultEarnViewProps {
  header: ReactNode;
}

const LP_CAP = 120_000_000;
const EPOCH_MS = 7 * 24 * 60 * 60 * 1000;
const LIQUIDITY_COVERAGE = 0.95;
const LTV_USD = 90_005_119;
const WITHDRAW_REWARD_USDC = 1000;

const epochs: EpochInfo[] = [
  { id: "E-2026-06", project: "Liquidity Growth Sprint", startAt: "2026-02-12T00:00:00Z", endAt: "2026-02-19T00:00:00Z", projectApr: 13.8, navStart: 1.0261, navNow: 1.0319 },
  { id: "E-2026-07", project: "Delta Neutral Boost", startAt: "2026-02-19T00:00:00Z", endAt: "2026-02-26T00:00:00Z", projectApr: 16.42, navStart: 1.0319, navNow: 1.0394 },
  { id: "E-2026-08", project: "Revenue Pool Defense", startAt: "2026-02-26T00:00:00Z", endAt: "2026-03-05T00:00:00Z", projectApr: 12.95, navStart: 1.0394, navNow: 1.0425 },
  { id: "E-2026-09", project: "Cross-chain Rebalance", startAt: "2026-03-05T00:00:00Z", endAt: "2026-03-12T00:00:00Z", projectApr: 11.37, navStart: 1.0425, navNow: 1.0425 },
];

const navSeries = [
  { day: "Feb 01", nav: 1.0212 },
  { day: "Feb 05", nav: 1.0244 },
  { day: "Feb 09", nav: 1.0258 },
  { day: "Feb 13", nav: 1.0291 },
  { day: "Feb 17", nav: 1.0316 },
  { day: "Feb 21", nav: 1.0363 },
  { day: "Feb 24", nav: 1.0382 },
  { day: "Feb 27", nav: 1.0425 },
];

const formatUsd = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);

const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit" });

const LPVaultEarnView = ({ header }: LPVaultEarnViewProps) => {
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const [walletUsdc, setWalletUsdc] = useState(124);
  const [vaultPosition, setVaultPosition] = useState(133920.55);
  const [vaultTvl, setVaultTvl] = useState(84650120.14);
  const [pendingWithdraw, setPendingWithdraw] = useState<PendingWithdraw | null>(null);

  const now = Date.now();

  const currentEpoch = useMemo(() => {
    const found = epochs.find((epoch) => {
      const start = new Date(epoch.startAt).getTime();
      const end = new Date(epoch.endAt).getTime();
      return now >= start && now < end;
    });
    return found || epochs[epochs.length - 1];
  }, [now]);

  const currentEpochEndMs = new Date(currentEpoch.endAt).getTime();
  const currentEpochStartMs = new Date(currentEpoch.startAt).getTime();
  const epochProgress = Math.min(100, Math.max(0, ((now - currentEpochStartMs) / (currentEpochEndMs - currentEpochStartMs)) * 100));
  const requestableAmount = Math.max(0, vaultPosition - (pendingWithdraw?.amount || 0));
  const claimReady = pendingWithdraw ? now >= new Date(pendingWithdraw.claimableAt).getTime() : false;
  const depositInputAmount = Number(depositAmount) > 0 ? Number(depositAmount) : walletUsdc;
  const estimatedDepositReceiveFx100 = depositInputAmount / currentEpoch.navNow;
  const withdrawInputAmount = Number(withdrawAmount) > 0 ? Number(withdrawAmount) : requestableAmount;
  const estimatedWithdrawReceiveUsdc = withdrawInputAmount + WITHDRAW_REWARD_USDC;
  const navMonthReturn = ((navSeries[navSeries.length - 1].nav - navSeries[0].nav) / navSeries[0].nav) * 100;

  const handleDeposit = () => {
    const amount = Number(depositAmount);
    if (!amount || amount <= 0) return setActionMessage("Enter a valid deposit amount.");
    if (amount > walletUsdc) return setActionMessage("Insufficient USDC wallet balance.");
    if (vaultTvl + amount > LP_CAP) return setActionMessage("Vault cap reached. Deposit blocked by risk cap.");

    setWalletUsdc((prev) => prev - amount);
    setVaultPosition((prev) => prev + amount);
    setVaultTvl((prev) => prev + amount);
    setDepositAmount("");
    setActionMessage("Deposit submitted. Funds are active in current epoch.");
  };

  const handleWithdrawRequest = () => {
    const amount = Number(withdrawAmount);
    if (!amount || amount <= 0) return setActionMessage("Enter a valid withdraw request amount.");
    if (amount > requestableAmount) return setActionMessage("Amount exceeds requestable position.");

    const unlockByTimeMs = now + EPOCH_MS;
    const claimableAtMs = Math.max(unlockByTimeMs, currentEpochEndMs);
    const expectedUsdc = amount * LIQUIDITY_COVERAGE;
    const expectedFxSave = amount - expectedUsdc;

    setPendingWithdraw({
      amount,
      requestedAt: new Date(now).toISOString(),
      claimableAt: new Date(claimableAtMs).toISOString(),
      expectedUsdc,
      expectedFxSave,
    });

    setWithdrawAmount("");
    setActionMessage("Withdraw request submitted. Claim unlocks after 7 days and epoch end.");
  };

  const handleClaim = () => {
    if (!pendingWithdraw || !claimReady) return setActionMessage("Claim is not unlocked yet.");

    setVaultPosition((prev) => prev - pendingWithdraw.amount);
    setVaultTvl((prev) => prev - pendingWithdraw.amount);
    setWalletUsdc((prev) => prev + pendingWithdraw.expectedUsdc);
    setPendingWithdraw(null);
    setActionMessage("Claim completed. USDC + base fxSAVE settled to wallet.");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {header}
      <main className="flex-1 max-w-[95%] mx-auto px-3 py-4 w-full">
        <div className="mb-4">
          <h1 className="text-xl font-bold tracking-tight">LP VAULT EARN</h1>
          <p className="text-[11px] text-muted-foreground mt-1 max-w-4xl">
            Single LP Vault mode. Deposit USDC and earn project APR by epoch. Withdraw requires request first, then claim after 7 days and epoch end.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="text-[10px] text-muted-foreground flex items-center gap-1"><BadgeDollarSign className="h-3.5 w-3.5" /> Project APR</div>
            <div className="text-lg font-semibold mt-1 positive">{currentEpoch.projectApr.toFixed(2)}%</div>
            <div className="text-[10px] text-muted-foreground mt-1">{currentEpoch.id}</div>
          </div>
          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="text-[10px] text-muted-foreground flex items-center gap-1"><Wallet className="h-3.5 w-3.5" /> LTV</div>
            <div className="text-lg font-semibold mt-1 positive">{formatUsd(LTV_USD)}</div>
            <div className="text-[10px] text-muted-foreground mt-1">Locked trading value</div>
          </div>
          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="text-[10px] text-muted-foreground flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" /> Epoch Window</div>
            <div className="text-[10px] mt-1">{formatDateTime(currentEpoch.startAt)} - {formatDateTime(currentEpoch.endAt)}</div>
            <div className="mt-2 h-1.5 rounded bg-secondary overflow-hidden"><div className="h-full bg-[#8dfac5]" style={{ width: `${epochProgress}%` }} /></div>
          </div>
          <div className="bg-card border border-border-prominent rounded p-3">
            <div className="text-[10px] text-muted-foreground flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5" /> Past Month Return</div>
            <div className="text-sm font-semibold mt-1 positive">+3.84%</div>
            <div className="text-[10px] text-muted-foreground mt-1">30D NAV performance</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-4 mb-4">
          <section className="bg-card border border-border-prominent rounded p-3">
            <h2 className="text-sm font-semibold mb-3">Vault Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="border border-border rounded p-3">
                <div className="text-[10px] text-muted-foreground mb-2">Deposit USDC</div>
                <Input value={depositAmount} onChange={(e) => setDepositAmount(e.target.value)} placeholder="0.00" className="h-9 text-xs" />
                <button
                  type="button"
                  onClick={() => setDepositAmount(walletUsdc.toFixed(2))}
                  className="text-[10px] text-muted-foreground mt-2 hover:text-foreground transition-colors"
                >
                  Wallet: {formatUsd(walletUsdc)} USDC
                </button>
                <div className="text-[10px] text-muted-foreground mt-1">
                  Estimated Receive {estimatedDepositReceiveFx100.toFixed(0)} fx100
                </div>
                <Button className="w-full mt-3 h-8 text-xs" onClick={handleDeposit}>Deposit</Button>
              </div>
              <div className="border border-border rounded p-3">
                <div className="text-[10px] text-muted-foreground mb-2">Withdraw Request</div>
                <Input value={withdrawAmount} onChange={(e) => setWithdrawAmount(e.target.value)} placeholder="0.00" className="h-9 text-xs" />
                <button
                  type="button"
                  onClick={() => setWithdrawAmount(requestableAmount.toFixed(2))}
                  className="text-[10px] text-muted-foreground mt-2 hover:text-foreground transition-colors"
                >
                  Requestable: {requestableAmount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} fx100
                </button>
                <div className="text-[10px] text-muted-foreground mt-1">
                  Estimated Receive {estimatedWithdrawReceiveUsdc.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDC
                </div>
                <Button className="w-full mt-3 h-8 text-xs" onClick={handleWithdrawRequest}>Request Withdraw</Button>
              </div>
            </div>
            {actionMessage ? (
              <div className="mt-3 text-[10px] rounded border border-border bg-secondary/30 px-2 py-1.5 text-muted-foreground">{actionMessage}</div>
            ) : null}
          </section>

          <section className="bg-card border border-border-prominent rounded p-3">
            <h2 className="text-sm font-semibold mb-3">Your LP Position</h2>
            <div className="space-y-2 text-[11px]">
              <div className="flex justify-between"><span className="text-muted-foreground">Wallet USDC</span><span>{formatUsd(walletUsdc)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Vault Position</span><span>{formatUsd(vaultPosition)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Pending Withdraw</span><span>{formatUsd(pendingWithdraw?.amount || 0)}</span></div>
            </div>

            <div className="mt-3 border-t border-border pt-3">
              <div className="text-[10px] text-muted-foreground mb-1">Claim status</div>
              {pendingWithdraw ? (
                <>
                  <div className="text-[11px]">Unlock time: <span className="font-medium">{formatDateTime(pendingWithdraw.claimableAt)}</span></div>
                  <div className="text-[10px] text-muted-foreground mt-1">Expected payout: {formatUsd(pendingWithdraw.expectedUsdc)} USDC + {formatUsd(pendingWithdraw.expectedFxSave)} base fxSAVE</div>
                  <Button className="w-full mt-3 h-8 text-xs" disabled={!claimReady} onClick={handleClaim}>{claimReady ? "Claim" : "Claim Locked"}</Button>
                </>
              ) : (
                <div className="text-[10px] text-muted-foreground">No active withdraw request.</div>
              )}
            </div>
          </section>
        </div>

        <section className="bg-card border border-border-prominent rounded p-3 mb-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold">LP NAV Growth</h2>
            <span className="text-xs positive">30D {navMonthReturn >= 0 ? "+" : ""}{navMonthReturn.toFixed(2)}%</span>
          </div>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={navSeries} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis
                  domain={["dataMin - 0.002", "dataMax + 0.002"]}
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  width={44}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 6,
                    fontSize: 11,
                  }}
                  formatter={(value: number) => [`NAV ${value.toFixed(4)}`, "LP NAV"]}
                />
                <Line
                  type="monotone"
                  dataKey="nav"
                  stroke="#8dfac5"
                  strokeWidth={2}
                  dot={{ r: 2, fill: "#8dfac5", strokeWidth: 0 }}
                  activeDot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-card border border-border-prominent rounded overflow-hidden mb-4">
          <div className="px-3 py-2 border-b border-border bg-secondary text-[10px] text-muted-foreground">Epoch Projects (7-day cadence)</div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px]">
              <thead className="bg-secondary/50">
                <tr>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Epoch</th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Window</th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">Project APR</th>
                  <th className="text-left py-2 px-3 text-[10px] font-medium text-muted-foreground">NAV</th>
                </tr>
              </thead>
              <tbody>
                {epochs.map((epoch) => {
                  const epochStart = new Date(epoch.startAt).getTime();
                  const epochEnd = new Date(epoch.endAt).getTime();
                  const isCurrent = now >= epochStart && now < epochEnd;
                  return (
                    <tr key={epoch.id} className="border-t border-border hover:bg-secondary/30">
                      <td className="py-2 px-3 text-[11px] font-medium">
                        {epoch.id}
                        {isCurrent ? <span className="ml-2 text-[9px] px-1.5 py-0.5 rounded bg-[#8dfac5]/20 text-[#8dfac5]">Current</span> : null}
                      </td>
                      <td className="py-2 px-3 text-[10px] text-muted-foreground">{formatDateTime(epoch.startAt)} - {formatDateTime(epoch.endAt)}</td>
                      <td className="py-2 px-3 text-[11px] positive">{epoch.projectApr.toFixed(2)}%</td>
                      <td className="py-2 px-3 text-[11px]">{epoch.navStart.toFixed(4)} -&gt; {epoch.navNow.toFixed(4)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LPVaultEarnView;
