
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import CoffeeScanner from './components/CoffeeScanner';
import CoffeeChat from './components/CoffeeChat';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.ANALYZE);

  return (
    <div className="min-h-screen pl-20 bg-[#0a0a0a] text-[#e5e5e5] relative">
      {/* Visual background elements */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_2px_2px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[size:40px_40px]" />
      </div>
      <div className="fixed top-20 right-20 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-20 left-40 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <Navigation currentView={currentView} setView={setCurrentView} />

      <main className="relative z-10 transition-all duration-500 animate-in fade-in">
        {currentView === View.ANALYZE && <CoffeeScanner />}
        {currentView === View.CHAT && <CoffeeChat />}
        {currentView === View.HISTORY && (
          <div className="max-w-4xl mx-auto py-20 px-6 text-center space-y-4 opacity-50">
            <h2 className="text-2xl font-light tracking-widest uppercase">Encryption Protected</h2>
            <p className="mono text-xs text-gray-500">History module requires elevated clearance (v4.0 expected)</p>
            <div className="w-12 h-0.5 bg-accent mx-auto mt-8" />
          </div>
        )}
      </main>

      {/* Futuristic status bar */}
      <footer className="fixed bottom-0 left-20 right-0 h-10 glass border-t border-white/5 flex items-center px-6 justify-between z-40">
        <div className="flex gap-6 items-center">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span className="mono text-[8px] uppercase tracking-widest text-gray-500">Sub-Link: Stable</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="mono text-[8px] uppercase tracking-widest text-gray-500">Sync: 18.2ms</span>
          </div>
        </div>
        <div className="mono text-[8px] uppercase tracking-[0.3em] text-accent/50 font-bold">
          Neural Engine: COFFEA-OS V.7.24-QUANTUM
        </div>
        <div className="mono text-[8px] text-gray-600">
          {new Date().toISOString().split('T')[0]} // {new Date().toLocaleTimeString([], { hour12: false })}
        </div>
      </footer>
    </div>
  );
};

export default App;
