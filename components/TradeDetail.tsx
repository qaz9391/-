import React, { useState, useEffect } from 'react';
import { tradeService } from '../services/tradeService';
import { Trade } from '../types';

interface TradeDetailProps {
  tradeId: string | null;
  onBack: () => void;
}

const TradeDetail: React.FC<TradeDetailProps> = ({ tradeId, onBack }) => {
  const [formData, setFormData] = useState<Partial<Trade>>({
    symbol: '',
    type: 'LONG',
    entryPrice: 0,
    stopLoss: 0,
    takeProfit: 0,
    timeframe: '1H',
    strategy: '',
    psychology: '😌',
    notes: '',
    status: 'OPEN',
    date: new Date().toISOString()
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (tradeId) {
      setLoading(true);
      tradeService.fetchTrades().then(trades => {
        const trade = trades.find(t => t.id === tradeId);
        if (trade) {
          setFormData(trade);
        }
        setLoading(false);
      });
    }
  }, [tradeId]);

  const handleChange = (field: keyof Trade, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      if (tradeId) {
        await tradeService.updateTrade(tradeId, formData);
      } else {
        await tradeService.createTrade(formData as Trade);
      }
      onBack();
    } catch (error) {
      alert('Error saving trade');
    } finally {
      setLoading(false);
    }
  };

  // RR Calculation
  const entry = Number(formData.entryPrice) || 0;
  const sl = Number(formData.stopLoss) || 0;
  const tp = Number(formData.takeProfit) || 0;

  let risk = 0;
  let reward = 0;

  if (formData.type === 'LONG') {
    risk = entry - sl;
    reward = tp - entry;
  } else {
    risk = sl - entry;
    reward = entry - tp;
  }

  const rr = risk > 0 ? (reward / risk).toFixed(2) : '0';

  if (loading && tradeId && !formData.symbol) return <div className="p-10 text-center text-white">Loading...</div>;

  return (
    <div className="flex flex-col pb-32 bg-background-dark min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between bg-background-dark/95 backdrop-blur-md p-4 border-b border-white/5">
        <button
          onClick={onBack}
          className="flex size-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined text-white">arrow_back_ios_new</span>
        </button>
        <div className="flex-1 text-center px-4">
          <input
            type="text"
            value={formData.symbol}
            onChange={e => handleChange('symbol', e.target.value.toUpperCase())}
            placeholder="SYMBOL"
            className="bg-transparent text-lg font-bold tracking-tight text-white text-center w-full focus:outline-none placeholder-slate-600"
          />
        </div>
        <button
          onClick={handleSave}
          disabled={loading}
          className="flex h-10 items-center justify-center px-2 text-primary font-semibold hover:text-green-400 transition-colors disabled:opacity-50"
        >
          {loading ? '保存中...' : '儲存'}
        </button>
      </header>

      <main className="flex-1 flex flex-col gap-6 p-4">
        {/* Price Info Card */}
        <section className="rounded-xl bg-card-dark p-5 shadow-lg border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-2">
              <button
                onClick={() => handleChange('type', formData.type === 'LONG' ? 'SHORT' : 'LONG')}
                className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-bold ring-1 ring-inset cursor-pointer ${formData.type === 'LONG' ? 'bg-primary/10 text-primary ring-primary/20' : 'bg-red-500/10 text-red-500 ring-red-500/20'}`}>
                {formData.type === 'LONG' ? '做多 (LONG)' : '做空 (SHORT)'}
              </button>
              <input
                type="text"
                value={formData.timeframe}
                onChange={e => handleChange('timeframe', e.target.value)}
                className="inline-flex items-center rounded-md bg-white/5 px-2.5 py-1 text-xs font-bold text-slate-300 ring-1 ring-inset ring-white/10 w-16 text-center bg-transparent border-none outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">入場價</span>
              <input
                type="number"
                value={formData.entryPrice}
                onChange={e => handleChange('entryPrice', e.target.value)}
                className="text-xl font-bold font-mono tracking-tight text-white bg-transparent w-full focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1 border-l border-white/5 pl-4">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">止損</span>
              <input
                type="number"
                value={formData.stopLoss}
                onChange={e => handleChange('stopLoss', e.target.value)}
                className="text-xl font-bold font-mono tracking-tight text-danger bg-transparent w-full focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1 border-l border-white/5 pl-4">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">止盈</span>
              <input
                type="number"
                value={formData.takeProfit}
                onChange={e => handleChange('takeProfit', e.target.value)}
                className="text-xl font-bold font-mono tracking-tight text-primary bg-transparent w-full focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <span className="text-sm font-medium text-slate-400">風報比 (R:R)</span>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-24 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full w-[65%] bg-primary rounded-full shadow-[0_0_8px_#0df20d]"></div>
              </div>
              <span className="text-base font-bold text-primary">{rr} R</span>
            </div>
          </div>
        </section>

        {/* Psychology & Notes */}
        <section>
          <h2 className="pb-3 text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">psychology</span>
            交易心理
          </h2>
          <div className="rounded-xl bg-card-dark p-4 border border-white/5">
            <div className="flex gap-2 mb-4 overflow-x-auto hide-scrollbar">
              {['😌', '😰', '🤬', '🤑'].map(emoji => (
                <button
                  key={emoji}
                  onClick={() => handleChange('psychology', emoji)}
                  className={`flex-1 min-w-[70px] flex flex-col items-center justify-center gap-1 rounded-lg border py-2 transition-all ${formData.psychology === emoji ? 'border-primary bg-primary/10' : 'border-white/5 bg-white/5 opacity-50'}`}
                >
                  <span className="text-xl">{emoji}</span>
                  <span className={`text-[10px] font-bold uppercase ${formData.psychology === emoji ? 'text-primary' : 'text-slate-500'}`}>
                    {emoji === '😌' ? '平靜' : emoji === '😰' ? '恐懼' : emoji === '🤬' ? '報復' : '貪婪'}
                  </span>
                </button>
              ))}
            </div>
            <textarea
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              className="w-full rounded-lg border-0 bg-background-dark/50 p-3 text-sm leading-relaxed text-slate-200 placeholder-slate-600 focus:ring-1 focus:ring-primary h-32 resize-none"
              placeholder="記錄您的想法..."
            />
          </div>
        </section>

        <section>
          <h2 className="pb-3 text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            狀態
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => handleChange('status', 'OPEN')}
              className={`flex-1 py-2 rounded-lg font-bold text-sm border ${formData.status === 'OPEN' ? 'border-primary text-primary bg-primary/10' : 'border-white/10 text-slate-400 bg-white/5'}`}
            >
              進行中 (OPEN)
            </button>
            <button
              onClick={() => handleChange('status', 'CLOSED')}
              className={`flex-1 py-2 rounded-lg font-bold text-sm border ${formData.status === 'CLOSED' ? 'border-slate-400 text-white bg-slate-700' : 'border-white/10 text-slate-400 bg-white/5'}`}
            >
              已結倉 (CLOSED)
            </button>
          </div>
          {formData.status === 'CLOSED' && (
            <div className="mt-4">
              <p className="text-xs text-slate-400 mb-2">結算盈虧 (PnL)</p>
              <input
                type="number"
                value={formData.pnl || ''}
                onChange={e => handleChange('pnl', Number(e.target.value))}
                placeholder="0.00"
                className="w-full bg-card-dark border border-white/10 rounded-lg p-3 text-white font-bold"
              />
            </div>
          )}
        </section>

      </main>
    </div>
  );
};

export default TradeDetail;
