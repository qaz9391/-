
import React, { useEffect, useState } from 'react';
import { tradeService } from '../services/tradeService';
import { Trade } from '../types';

interface HistoryProps {
  onTradeClick: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ onTradeClick }) => {
  const [history, setHistory] = useState<Trade[]>([]);

  useEffect(() => {
    const loadTrades = async () => {
      const data = await tradeService.fetchTrades();
      setHistory(data);
    };
    loadTrades();
  }, []);

  const totalTrades = history.length;
  const closedTrades = history.filter(t => t.status === 'CLOSED');
  const winCount = closedTrades.filter(t => (t.pnl || 0) > 0).length;
  const winRate = closedTrades.length > 0 ? (winCount / closedTrades.length * 100).toFixed(0) : 0;
  const totalPnl = closedTrades.reduce((acc, t) => acc + (t.pnl || 0), 0);

  return (
    <div className="flex flex-col pb-32 animate-in fade-in slide-in-from-right-4 duration-300">
      <header className="flex items-center sticky top-0 z-10 bg-background-dark/95 backdrop-blur-sm p-4 border-b border-white/5">
        <h2 className="text-white text-lg font-bold flex-1 text-center">交易歷史</h2>
      </header>

      <div className="px-4 py-4">
        {/* Performance Summary Header */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card-dark rounded-xl p-3 border border-card-border text-center">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">交易數</p>
            <p className="text-lg font-extrabold text-white">{totalTrades}</p>
          </div>
          <div className="bg-card-dark rounded-xl p-3 border border-card-border text-center">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">勝率</p>
            <p className="text-lg font-extrabold text-primary">{winRate}%</p>
          </div>
          <div className="bg-card-dark rounded-xl p-3 border border-card-border text-center">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">淨利</p>
            <p className={`text-lg font-extrabold ${totalPnl >= 0 ? 'text-primary' : 'text-danger'}`}>
              {totalPnl >= 0 ? '+' : ''}${totalPnl.toFixed(0)}
            </p>
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto hide-scrollbar">
          {['全部', '盈利', '虧損', '做多', '做空'].map((tag, i) => (
            <button key={tag} className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${i === 0 ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20'}`}>
              {tag}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          {history.length === 0 ? (
            <div className="text-center text-slate-500 py-10">暫無交易記錄</div>
          ) : (
            history.map(trade => (
              <div
                key={trade.id}
                onClick={() => trade.id && onTradeClick(trade.id)}
                className="flex items-center justify-between p-4 rounded-xl bg-card-dark border border-card-border hover:bg-white/5 hover:border-white/10 transition-all cursor-pointer active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <div className={`flex items-center justify-center size-9 rounded-full ${(trade.pnl || 0) > 0 ? 'bg-primary/10 text-primary' : 'bg-red-500/10 text-red-500'} border border-current opacity-80`}>
                    <span className="material-symbols-outlined text-[20px]">
                      {trade.type === 'LONG' ? 'trending_up' : 'trending_down'}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-white tracking-tight">{trade.symbol}</span>
                    <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{new Date(trade.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-extrabold tracking-tight ${(trade.pnl || 0) > 0 ? 'text-primary' : 'text-danger'}`}>
                    {(trade.pnl || 0) > 0 ? '+' : ''}{(trade.pnl || 0).toFixed(2)}
                  </p>
                  <div className="flex items-center justify-end gap-1">
                    <span className={`text-[10px] font-bold px-1 rounded uppercase tracking-tighter ${(trade.pnl || 0) > 0 ? 'bg-primary/10 text-primary' : 'bg-danger/10 text-danger'}`}>
                      {(trade.pnl || 0) > 0 ? '獲利' : '虧損'}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default History;
