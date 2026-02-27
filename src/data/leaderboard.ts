export type LeaderboardTimeframe = "24H" | "7D" | "30D" | "ALL";

export type LeaderboardSortMetric = "pnl" | "roi" | "volume";

export interface LeaderboardRecord {
  wallet: string;
  displayName?: string;
  accountValue: number;
  pnl: number;
  volume: number;
  trades: number;
  timestamp: string;
  roundId: string;
}

export interface LeaderboardRound {
  id: string;
  label: string;
  startAt: string;
  endAt: string;
}

export const leaderboardRounds: LeaderboardRound[] = [
  { id: "R1", label: "Season 1 - Round 1", startAt: "2025-12-01T00:00:00Z", endAt: "2025-12-31T23:59:59Z" },
  { id: "R2", label: "Season 1 - Round 2", startAt: "2026-01-01T00:00:00Z", endAt: "2026-01-31T23:59:59Z" },
  { id: "R3", label: "Season 1 - Round 3", startAt: "2026-02-01T00:00:00Z", endAt: "2026-02-28T23:59:59Z" },
];

export const leaderboardRecords: LeaderboardRecord[] = [
  { wallet: "0x9f13...12ab", displayName: "WhaleOne", accountValue: 2420000000, pnl: 120500000, volume: 1800000000, trades: 16200, timestamp: "2025-12-28T18:20:00Z", roundId: "R1" },
  { wallet: "0x6ef1...00ac", displayName: "GammaDesk", accountValue: 322000000, pnl: 88700000, volume: 990000000, trades: 12450, timestamp: "2025-12-26T20:02:00Z", roundId: "R1" },
  { wallet: "0x11ce...9a2f", displayName: "QuantFox", accountValue: 145000000, pnl: 66300000, volume: 640000000, trades: 9610, timestamp: "2025-12-21T05:47:00Z", roundId: "R1" },
  { wallet: "0xa350...015f", displayName: "ApexLiq", accountValue: 188000000, pnl: 54100000, volume: 730000000, trades: 11230, timestamp: "2025-12-27T23:17:00Z", roundId: "R1" },
  { wallet: "0xfdc5...c314", displayName: "MacroPilot", accountValue: 201000000, pnl: 49800000, volume: 810000000, trades: 11930, timestamp: "2025-12-29T09:14:00Z", roundId: "R1" },
  { wallet: "0xe554...c270", displayName: "OrionVault", accountValue: 92000000, pnl: 45500000, volume: 420000000, trades: 7020, timestamp: "2025-12-25T00:05:00Z", roundId: "R1" },
  { wallet: "0x3401...16e2", displayName: "RiverAlgo", accountValue: 156000000, pnl: 38200000, volume: 580000000, trades: 8690, timestamp: "2025-12-23T14:47:00Z", roundId: "R1" },
  { wallet: "0x88aa...2201", displayName: "HydraMM", accountValue: 96000000, pnl: 34100000, volume: 1250000000, trades: 33200, timestamp: "2025-12-30T11:11:00Z", roundId: "R1" },
  { wallet: "0xb712...0e31", displayName: "VolTitan", accountValue: 132000000, pnl: 30200000, volume: 4200000000, trades: 90210, timestamp: "2025-12-30T08:40:00Z", roundId: "R1" },
  { wallet: "0xd222...54af", displayName: "SteadyArb", accountValue: 67000000, pnl: 28100000, volume: 355000000, trades: 6100, timestamp: "2025-12-22T18:04:00Z", roundId: "R1" },
  { wallet: "0x7c99...f110", displayName: "DeltaBot", accountValue: 57000000, pnl: 21000000, volume: 490000000, trades: 9230, timestamp: "2025-12-24T11:17:00Z", roundId: "R1" },
  { wallet: "0x55cc...81f0", displayName: "NovaQuant", accountValue: 79000000, pnl: 15500000, volume: 605000000, trades: 11700, timestamp: "2025-12-19T16:29:00Z", roundId: "R1" },
  { wallet: "0x41eb...629b", displayName: "FlashMeme", accountValue: 28000000, pnl: 12100000, volume: 210000000, trades: 5200, timestamp: "2025-12-20T21:10:00Z", roundId: "R1" },
  { wallet: "0x9ab0...77df", displayName: "BearHedge", accountValue: 33000000, pnl: -6800000, volume: 160000000, trades: 4310, timestamp: "2025-12-18T02:37:00Z", roundId: "R1" },
  { wallet: "0xc901...a82d", displayName: "DriftShort", accountValue: 41000000, pnl: -12500000, volume: 195000000, trades: 5580, timestamp: "2025-12-16T03:33:00Z", roundId: "R1" },

  { wallet: "0x7c99...f110", displayName: "DeltaBot", accountValue: 145000000, pnl: 95200000, volume: 1360000000, trades: 21400, timestamp: "2026-01-30T11:17:00Z", roundId: "R2" },
  { wallet: "0xb712...0e31", displayName: "VolTitan", accountValue: 221000000, pnl: 80300000, volume: 5300000000, trades: 118400, timestamp: "2026-01-31T08:40:00Z", roundId: "R2" },
  { wallet: "0x88aa...2201", displayName: "HydraMM", accountValue: 154000000, pnl: 74200000, volume: 3100000000, trades: 74500, timestamp: "2026-01-30T11:11:00Z", roundId: "R2" },
  { wallet: "0x41eb...629b", displayName: "FlashMeme", accountValue: 168000000, pnl: 70100000, volume: 980000000, trades: 14900, timestamp: "2026-01-28T21:10:00Z", roundId: "R2" },
  { wallet: "0x3401...16e2", displayName: "RiverAlgo", accountValue: 210000000, pnl: 58300000, volume: 1210000000, trades: 17650, timestamp: "2026-01-29T14:47:00Z", roundId: "R2" },
  { wallet: "0x9f13...12ab", displayName: "WhaleOne", accountValue: 2530000000, pnl: 52000000, volume: 2250000000, trades: 18880, timestamp: "2026-01-31T18:20:00Z", roundId: "R2" },
  { wallet: "0x55cc...81f0", displayName: "NovaQuant", accountValue: 131000000, pnl: 48200000, volume: 1470000000, trades: 23200, timestamp: "2026-01-27T16:29:00Z", roundId: "R2" },
  { wallet: "0xfdc5...c314", displayName: "MacroPilot", accountValue: 228000000, pnl: 42100000, volume: 890000000, trades: 12830, timestamp: "2026-01-25T09:14:00Z", roundId: "R2" },
  { wallet: "0xa350...015f", displayName: "ApexLiq", accountValue: 196000000, pnl: 38900000, volume: 780000000, trades: 11310, timestamp: "2026-01-24T23:17:00Z", roundId: "R2" },
  { wallet: "0x6ef1...00ac", displayName: "GammaDesk", accountValue: 305000000, pnl: 34100000, volume: 1110000000, trades: 14110, timestamp: "2026-01-26T20:02:00Z", roundId: "R2" },
  { wallet: "0xd222...54af", displayName: "SteadyArb", accountValue: 98000000, pnl: 28100000, volume: 620000000, trades: 9150, timestamp: "2026-01-23T18:04:00Z", roundId: "R2" },
  { wallet: "0x11ce...9a2f", displayName: "QuantFox", accountValue: 138000000, pnl: 19400000, volume: 540000000, trades: 8420, timestamp: "2026-01-20T05:47:00Z", roundId: "R2" },
  { wallet: "0xe554...c270", displayName: "OrionVault", accountValue: 102000000, pnl: 10200000, volume: 470000000, trades: 7330, timestamp: "2026-01-18T00:05:00Z", roundId: "R2" },
  { wallet: "0x9ab0...77df", displayName: "BearHedge", accountValue: 29000000, pnl: -15100000, volume: 220000000, trades: 6020, timestamp: "2026-01-15T02:37:00Z", roundId: "R2" },
  { wallet: "0xc901...a82d", displayName: "DriftShort", accountValue: 26000000, pnl: -24300000, volume: 318000000, trades: 9110, timestamp: "2026-01-12T03:33:00Z", roundId: "R2" },

  { wallet: "0x55cc...81f0", displayName: "NovaQuant", accountValue: 290000000, pnl: 140800000, volume: 1880000000, trades: 25310, timestamp: "2026-02-27T16:29:00Z", roundId: "R3" },
  { wallet: "0x9f13...12ab", displayName: "WhaleOne", accountValue: 2680000000, pnl: 96400000, volume: 2410000000, trades: 19620, timestamp: "2026-02-27T18:20:00Z", roundId: "R3" },
  { wallet: "0xe554...c270", displayName: "OrionVault", accountValue: 225000000, pnl: 90100000, volume: 1260000000, trades: 16510, timestamp: "2026-02-27T00:05:00Z", roundId: "R3" },
  { wallet: "0xd222...54af", displayName: "SteadyArb", accountValue: 174000000, pnl: 76300000, volume: 910000000, trades: 13320, timestamp: "2026-02-26T18:04:00Z", roundId: "R3" },
  { wallet: "0xa350...015f", displayName: "ApexLiq", accountValue: 211000000, pnl: 60200000, volume: 860000000, trades: 11920, timestamp: "2026-02-26T23:17:00Z", roundId: "R3" },
  { wallet: "0x3401...16e2", displayName: "RiverAlgo", accountValue: 241000000, pnl: 51800000, volume: 1550000000, trades: 20140, timestamp: "2026-02-25T14:47:00Z", roundId: "R3" },
  { wallet: "0x88aa...2201", displayName: "HydraMM", accountValue: 180000000, pnl: 43400000, volume: 4220000000, trades: 98300, timestamp: "2026-02-27T11:11:00Z", roundId: "R3" },
  { wallet: "0xb712...0e31", displayName: "VolTitan", accountValue: 310000000, pnl: 35500000, volume: 7300000000, trades: 156800, timestamp: "2026-02-27T08:40:00Z", roundId: "R3" },
  { wallet: "0x6ef1...00ac", displayName: "GammaDesk", accountValue: 276000000, pnl: 28900000, volume: 980000000, trades: 12220, timestamp: "2026-02-24T20:02:00Z", roundId: "R3" },
  { wallet: "0x11ce...9a2f", displayName: "QuantFox", accountValue: 152000000, pnl: 23000000, volume: 620000000, trades: 8640, timestamp: "2026-02-22T05:47:00Z", roundId: "R3" },
  { wallet: "0xfdc5...c314", displayName: "MacroPilot", accountValue: 196000000, pnl: 17100000, volume: 750000000, trades: 11030, timestamp: "2026-02-21T09:14:00Z", roundId: "R3" },
  { wallet: "0x7c99...f110", displayName: "DeltaBot", accountValue: 123000000, pnl: 8500000, volume: 1230000000, trades: 18710, timestamp: "2026-02-20T11:17:00Z", roundId: "R3" },
  { wallet: "0x41eb...629b", displayName: "FlashMeme", accountValue: 91000000, pnl: -25200000, volume: 650000000, trades: 12880, timestamp: "2026-02-27T21:10:00Z", roundId: "R3" },
  { wallet: "0x9ab0...77df", displayName: "BearHedge", accountValue: 17000000, pnl: -48600000, volume: 410000000, trades: 11450, timestamp: "2026-02-27T02:37:00Z", roundId: "R3" },
  { wallet: "0xc901...a82d", displayName: "DriftShort", accountValue: 12000000, pnl: -72100000, volume: 960000000, trades: 27600, timestamp: "2026-02-27T03:33:00Z", roundId: "R3" }
];
