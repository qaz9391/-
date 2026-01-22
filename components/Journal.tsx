
import React, { useState } from 'react';

const Journal: React.FC = () => {
  const [search, setSearch] = useState('');
  
  const entries = [
    { id: '1', date: '2023-11-28', title: '大盤結構轉變', mood: '😌', category: '市場觀察', content: 'BTC 在 38k 遇阻，市場情緒開始轉向。今天主要是觀察，沒有過度交易。' },
    { id: '2', date: '2023-11-27', title: '情緒化交易警示', mood: '😰', category: '自我反思', content: '在 SOL 突破失敗後想報復性做空，幸好止損及時。需要休息，明天再戰。' },
    { id: '3', date: '2023-11-25', title: '完美的趨勢單', mood: '🤑', category: '復盤總結', content: '跟隨 4H 趨勢進場，並在 1:3 盈虧比處平倉一半。嚴格執行計畫的感覺真好。' },
  ];

  const filteredEntries = entries.filter(e => e.title.includes(search) || e.content.includes(search));

  return (
    <div className="flex flex-col pb-32 animate-in fade-in slide-in-from-right-4 duration-300">
      <header className="flex items-center sticky top-0 z-10 bg-background-dark/95 backdrop-blur-sm p-4 border-b border-white/5">
        <h2 className="text-white text-lg font-bold flex-1 text-center">交易日誌</h2>
      </header>
      
      <div className="p-4 flex flex-col gap-4">
        {/* Search Bar */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-lg">search</span>
          <input 
            type="text" 
            placeholder="搜尋日誌..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-card-dark border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
          />
        </div>

        <button className="flex items-center justify-center gap-2 w-full py-4 rounded-xl border border-dashed border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 transition-all active:scale-[0.98]">
          <span className="material-symbols-outlined">edit_note</span>
          <span className="font-bold text-sm tracking-tight">撰寫今日心得</span>
        </button>

        <div className="flex flex-col gap-3">
          {filteredEntries.map(entry => (
            <div key={entry.id} className="p-4 rounded-xl bg-card-dark border border-card-border hover:border-white/10 transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-white/5 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {entry.mood}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-tight">{entry.title}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-primary font-bold px-1.5 py-0.5 bg-primary/10 rounded uppercase tracking-tighter">{entry.category}</span>
                      <span className="text-[10px] text-slate-500 font-medium">{entry.date}</span>
                    </div>
                  </div>
                </div>
                <button className="material-symbols-outlined text-slate-600 text-[20px] hover:text-white transition-colors">more_vert</button>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mt-2">
                {entry.content}
              </p>
            </div>
          ))}
          {filteredEntries.length === 0 && (
            <div className="text-center py-12 text-slate-600">
              <span className="material-symbols-outlined text-4xl mb-2">auto_stories</span>
              <p className="text-xs font-bold uppercase tracking-widest">無相關紀錄</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Journal;
