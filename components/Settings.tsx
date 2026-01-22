
import React, { useState } from 'react';
import { ThemeType } from '../types';

interface SettingsProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

const Settings: React.FC<SettingsProps> = ({ currentTheme, onThemeChange }) => {
  const [privacyMode, setPrivacyMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const themes: { id: ThemeType; label: string; color: string }[] = [
    { id: 'green', label: '螢光綠', color: '#0df20d' },
    { id: 'blue', label: '科技藍', color: '#00d4ff' },
    { id: 'purple', label: '星際紫', color: '#bd00ff' },
    { id: 'gold', label: '奢華金', color: '#ffcc00' },
  ];

  return (
    <div className="flex flex-col pb-32 animate-in fade-in slide-in-from-right-4 duration-300">
      <header className="flex items-center sticky top-0 z-10 bg-background-dark/95 backdrop-blur-sm p-4 border-b border-white/5">
        <h2 className="text-white text-lg font-bold flex-1 text-center">應用設定</h2>
      </header>

      <div className="p-4 flex flex-col gap-6">
        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 ml-1">個人化設置</h3>
          <div className="bg-card-dark rounded-2xl border border-card-border p-5">
            <p className="text-sm font-bold text-white mb-4">主題色彩 (Change Colors)</p>
            <div className="grid grid-cols-4 gap-3">
              {themes.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => onThemeChange(theme.id)}
                  className={`flex flex-col items-center gap-2 group transition-all`}
                >
                  <div 
                    className={`size-12 rounded-full border-2 transition-all flex items-center justify-center ${currentTheme === theme.id ? 'border-white scale-110 shadow-[0_0_15px_rgba(var(--primary-rgb),0.5)]' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    style={{ backgroundColor: theme.color }}
                  >
                    {currentTheme === theme.id && <span className="material-symbols-outlined text-black font-bold">check</span>}
                  </div>
                  <span className={`text-[10px] font-bold tracking-tight ${currentTheme === theme.id ? 'text-white' : 'text-slate-500'}`}>{theme.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 ml-1">進階功能</h3>
          <div className="bg-card-dark rounded-2xl border border-card-border overflow-hidden">
             <div className="flex items-center justify-between p-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-slate-400">visibility_off</span>
                  <div>
                    <p className="text-sm font-medium text-slate-200">隱私模式</p>
                    <p className="text-[10px] text-slate-500">隱藏儀表板金額</p>
                  </div>
                </div>
                <button 
                  onClick={() => setPrivacyMode(!privacyMode)}
                  className={`w-10 h-6 rounded-full transition-colors relative ${privacyMode ? 'bg-primary' : 'bg-white/10'}`}
                >
                  <div className={`absolute top-1 size-4 rounded-full bg-white transition-all ${privacyMode ? 'left-5' : 'left-1'}`} />
                </button>
             </div>
             <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-slate-400">notifications_active</span>
                  <div>
                    <p className="text-sm font-medium text-slate-200">系統通知</p>
                    <p className="text-[10px] text-slate-500">推播交易提醒與報價</p>
                  </div>
                </div>
                <button 
                  onClick={() => setNotifications(!notifications)}
                  className={`w-10 h-6 rounded-full transition-colors relative ${notifications ? 'bg-primary' : 'bg-white/10'}`}
                >
                  <div className={`absolute top-1 size-4 rounded-full bg-white transition-all ${notifications ? 'left-5' : 'left-1'}`} />
                </button>
             </div>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 ml-1">帳戶設定</h3>
          <div className="bg-card-dark rounded-2xl border border-card-border overflow-hidden">
            {[
              { icon: 'person', label: '編輯個人資料' },
              { icon: 'account_balance_wallet', label: '串接交易所 API' },
              { icon: 'security', label: '帳號安全性' },
              { icon: 'help', label: '說明與支援' }
            ].map((item, idx, arr) => (
              <button 
                key={item.label}
                className={`flex items-center justify-between w-full p-4 hover:bg-white/5 transition-colors ${idx !== arr.length - 1 ? 'border-b border-white/5' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-slate-400 text-lg">{item.icon}</span>
                  <span className="text-sm font-medium text-slate-200">{item.label}</span>
                </div>
                <span className="material-symbols-outlined text-slate-600 text-sm">chevron_right</span>
              </button>
            ))}
          </div>
        </section>

        <button className="mt-4 p-4 rounded-xl bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 transition-all active:scale-[0.98]">
          <p className="text-red-500 text-sm font-bold tracking-tight text-center">登出帳戶</p>
        </button>
        
        <p className="text-center text-[10px] text-slate-600 font-bold uppercase tracking-widest mt-4">
          Trading Performance Tracker v1.2.0
        </p>
      </div>
    </div>
  );
};

export default Settings;
