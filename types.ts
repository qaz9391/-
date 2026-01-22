
export enum AppView {
  DASHBOARD = 'dashboard',
  TRADE_DETAIL = 'trade_detail',
  HISTORY = 'history',
  JOURNAL = 'journal',
  SETTINGS = 'settings'
}

export interface Trade {
  id?: string; // Optional for new trades before saving
  symbol: string;
  type: 'LONG' | 'SHORT';
  entryPrice: number;
  stopLoss: number;
  takeProfit: number;
  timeframe: string;
  strategy: string;
  psychology: string;
  notes: string;
  pnl?: number; // Calculated or from DB
  date: string;
  status: 'OPEN' | 'CLOSED';
}

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  mood: string;
  content: string;
}

export interface ChartData {
  date: string;
  value: number;
}

export type ThemeType = 'green' | 'blue' | 'purple' | 'gold';
