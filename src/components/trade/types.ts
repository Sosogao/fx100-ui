export interface PositionItem {
  symbol: string;
  leverage: number;
  side: string;
  amount: number;
  positionValue: number;
  entryPrice: number;
  oracle: number;
  pnl: number;
  pnlPercent: number;
  liqPrice: number;
  marginUsed: number;
  funding: number;
}
