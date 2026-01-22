
import React, { useState, useEffect } from 'react';
import EquityChart from './EquityChart';
import { tradeService } from '../services/tradeService';

interface DashboardProps {
  onTradeClick: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onTradeClick }) => {
  const [selectedRange, setSelectedRange] = useState('1W');
  const [stats, setStats] = useState({ totalPnl: 0, winRate: 0, totalTrades: 0 });
  const [chartData, setChartData] = useState<any[]>([]);

  const ranges = ['1D', '1W', '1M', '1Y', 'ALL'];

  useEffect(() => {
    const loadStats = async () => {
      const data = await tradeService.fetchStats();
      setStats(data);
      const curve = await tradeService.getEquityCurve();
      setChartData(curve);
    };
    loadStats();
  }, [selectedRange]);

  return (
    <div className="flex flex-col pb-24 animate-in fade-in duration-500">
      {/* Header */}
      <header className="flex items-center sticky top-0 z-10 bg-background-dark/95 backdrop-blur-sm p-4 pb-2 justify-between">
        <div className="w-12"></div>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">統計分析</h2>
        <div className="w-12 text-right">
          <span className="material-symbols-outlined text-white/50 cursor-pointer hover:text-white transition-colors">notifications</span>
        </div>
      </header>

      {/* Date Range Filter - Now Interactive */}
      <div className="flex justify-center py-4">
        <div className="flex bg-white/5 rounded-full p-1 border border-white/5">
          {ranges.map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRange(r)}
              className={`px-4 py-1 rounded-full text-xs font-medium transition-all duration-200 ${selectedRange === r
                ? 'bg-card-dark text-primary shadow-sm border border-white/10'
                : 'text-slate-400 hover:text-white'
                }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="flex flex-col px-4 gap-4">
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-card-dark border border-card-border shadow-sm">
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1">
              <p className="text-slate-400 text-sm font-medium leading-normal flex items-center gap-1">
                總盈虧 (Total P&L)
                <span className="material-symbols-outlined text-[16px] text-slate-500">info</span>
              </p>
              <p className={`text-white tracking-tight text-4xl font-extrabold leading-tight mt-1 ${stats.totalPnl >= 0 ? 'text-primary shadow-primary/20' : 'text-red-500 shadow-red-500/20'} drop-shadow-md`}>
                {stats.totalPnl >= 0 ? '+' : ''}${stats.totalPnl.toLocaleString()}
              </p>
            </div>
            <div className={`flex items-center justify-center size-12 rounded-full ${stats.totalPnl >= 0 ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-red-500/10 border-red-500/20 text-red-500'} border`}>
              <span className="material-symbols-outlined text-2xl">attach_money</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <span className="flex items-center text-primary text-sm font-bold bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
              <span className="material-symbols-outlined text-sm mr-0.5">trending_up</span>
              +15.2%
            </span>
            <span className="text-slate-500 text-xs">vs 上個週期</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2 rounded-xl p-5 bg-card-dark border border-card-border shadow-sm">
            <div className="flex justify-between items-center mb-1">
              <p className="text-slate-400 text-sm font-medium">勝率</p>
              <span className="material-symbols-outlined text-primary text-[22px]">pie_chart</span>
            </div>
            <p className="text-white tracking-tight text-2xl font-bold leading-tight">{stats.winRate.toFixed(1)}%</p>
            <p className="text-primary text-xs font-medium leading-normal flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">add</span> 2.1%
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-xl p-5 bg-card-dark border border-card-border shadow-sm">
            <div className="flex justify-between items-center mb-1">
              <p className="text-slate-400 text-sm font-medium">交易次數</p>
              <span className="material-symbols-outlined text-orange-500 text-[22px]">hourglass_empty</span>
            </div>
            <p className="text-white tracking-tight text-2xl font-bold leading-tight">{stats.totalTrades}</p>
            <p className="text-primary text-xs font-medium leading-normal flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">check_circle</span>
              活躍
            </p>
          </div>
        </div>
      </div>

      {/* Equity Chart */}
      <div className="flex flex-col px-4 py-6 mt-2">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-slate-400 text-sm font-medium leading-normal mb-1">收益曲線 ({selectedRange})</p>
            <p className="text-white tracking-tight text-xl font-bold leading-tight">$45,230.50</p>
          </div>
          <div className="flex items-center gap-1 text-primary bg-primary/10 px-2 py-1 rounded-md border border-primary/20">
            <span className="material-symbols-outlined text-sm">show_chart</span>
            <span className="text-sm font-bold">+12.5%</span>
          </div>
        </div>
        <div className="bg-card-dark/40 rounded-xl p-2 border border-card-border shadow-inner relative overflow-hidden">
          <div key={selectedRange} className="animate-in fade-in slide-in-from-bottom-2 duration-700">
            <EquityChart data={chartData} />
          </div>
        </div>
      </div>

      {/* Strategies */}
      <section className="pt-2">
        <div className="flex items-center px-4 pb-2 justify-between">
          <h3 className="text-white text-lg font-bold">最佳策略</h3>
          <span className="material-symbols-outlined text-slate-500 cursor-pointer hover:text-white transition-colors">chevron_right</span>
        </div>
        <div className="flex flex-col px-4 gap-3 mt-2">
          <div
            onClick={() => onTradeClick('1')}
            className="flex items-center justify-between p-4 rounded-xl bg-card-dark border border-card-border cursor-pointer hover:bg-white/5 hover:border-white/10 transition-all active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <span className="material-symbols-outlined text-[20px]">trending_up</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white tracking-tight">趨勢跟隨 (Trend Following)</span>
                <span className="text-xs text-slate-500">32 筆交易 • 72% 勝率</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-primary font-bold text-sm tracking-tight">+$15,230</p>
              <p className="text-[10px] uppercase font-bold text-slate-600">Avg: +$162</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
