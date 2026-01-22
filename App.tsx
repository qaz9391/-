
import React, { useState, useEffect } from 'react';
import { AppView, ThemeType } from './types';
import Dashboard from './components/Dashboard';
import TradeDetail from './components/TradeDetail';
import Journal from './components/Journal';
import History from './components/History';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [selectedTradeId, setSelectedTradeId] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeType>('green');

  useEffect(() => {
    const root = document.documentElement;
    const themes = {
      green: { color: '#0df20d', dark: '#0bb80b', rgb: '13, 242, 13' },
      blue: { color: '#00d4ff', dark: '#00aed1', rgb: '0, 212, 255' },
      purple: { color: '#bd00ff', dark: '#9d00d4', rgb: '189, 0, 255' },
      gold: { color: '#ffcc00', dark: '#d4aa00', rgb: '255, 204, 0' },
    };
    const active = themes[theme];
    root.style.setProperty('--primary-color', active.color);
    root.style.setProperty('--primary-dark', active.dark);
    root.style.setProperty('--primary-rgb', active.rgb);
  }, [theme]);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard onTradeClick={(id) => {
          setSelectedTradeId(id);
          setCurrentView(AppView.TRADE_DETAIL);
        }} />;
      case AppView.TRADE_DETAIL:
        return <TradeDetail tradeId={selectedTradeId} onBack={() => setCurrentView(AppView.DASHBOARD)} />;
      case AppView.JOURNAL:
        return <Journal />;
      case AppView.HISTORY:
        return <History onTradeClick={(id) => {
          setSelectedTradeId(id);
          setCurrentView(AppView.TRADE_DETAIL);
        }} />;
      case AppView.SETTINGS:
        return <Settings currentTheme={theme} onThemeChange={setTheme} />;
      default:
        return <Dashboard onTradeClick={(id) => {
          setSelectedTradeId(id);
          setCurrentView(AppView.TRADE_DETAIL);
        }} />;
    }
  };

  return (
    <div className="relative flex flex-col min-h-screen max-w-md mx-auto bg-background-dark shadow-2xl overflow-x-hidden">
      {renderView()}

      {/* Floating Bottom Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[calc(28rem-2rem)] bg-card-dark/85 backdrop-blur-xl p-2 rounded-2xl border border-white/10 flex justify-around items-center shadow-2xl z-50">
        <button 
          onClick={() => setCurrentView(AppView.DASHBOARD)}
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all ${currentView === AppView.DASHBOARD ? 'text-primary bg-primary/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <span className="material-symbols-outlined">home</span>
        </button>
        <button 
          onClick={() => setCurrentView(AppView.JOURNAL)}
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all ${currentView === AppView.JOURNAL ? 'text-primary bg-primary/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <span className="material-symbols-outlined">book</span>
        </button>
        <button 
          onClick={() => {
            setSelectedTradeId(null);
            setCurrentView(AppView.TRADE_DETAIL);
          }}
          className="flex flex-col items-center justify-center w-12 h-12 rounded-xl text-primary bg-primary/20 shadow-lg shadow-primary/10 transition-all transform hover:scale-110 active:scale-95"
        >
          <span className="material-symbols-outlined font-bold">add</span>
        </button>
        <button 
          onClick={() => setCurrentView(AppView.HISTORY)}
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all ${currentView === AppView.HISTORY ? 'text-primary bg-primary/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <span className="material-symbols-outlined">history</span>
        </button>
        <button 
          onClick={() => setCurrentView(AppView.SETTINGS)}
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all ${currentView === AppView.SETTINGS ? 'text-primary bg-primary/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <span className="material-symbols-outlined">settings</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
