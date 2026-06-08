"use client";

import React, { useState, useEffect } from "react";

// --- INLINE SVG COMPONENTS FOR PREMIUM LOOK ---

function TelegramIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M21.9 2.19a.75.75 0 0 0-.82-.04l-19 11a.75.75 0 0 0 .09 1.34l4.74 1.83 2.87 5.6a.75.75 0 0 0 1.25.13l2.84-3.5 4.93 3.65a.75.75 0 0 0 1.18-.52l3-18.5a.75.75 0 0 0-.9-.99Zm-14 13.91-2.92-1.13 14.52-8.4-11.6 9.53Zm4.51 4.67-1.74-3.41 7.21-5.92-5.47 9.33Z"
        fill="currentColor"
      />
    </svg>
  );
}

function DatabaseIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
      <path d="M3 5V19A9 3 0 0 0 21 19V5"></path>
      <path d="M3 12A9 3 0 0 0 21 12"></path>
    </svg>
  );
}

function ChartIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"></line>
      <line x1="12" y1="20" x2="12" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
  );
}

function ListIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6"></line>
      <line x1="8" y1="12" x2="21" y2="12"></line>
      <line x1="8" y1="18" x2="21" y2="18"></line>
      <line x1="3" y1="6" x2="3.01" y2="6"></line>
      <line x1="3" y1="12" x2="3.01" y2="12"></line>
      <line x1="3" y1="18" x2="3.01" y2="18"></line>
    </svg>
  );
}

function SparklesIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"></path>
      <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5Z"></path>
      <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z"></path>
    </svg>
  );
}

function TrendingUpIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  );
}

function WalletIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"></path>
      <path d="M4 6v12a2 2 0 0 0 2 2h14v-4"></path>
      <path d="M18 12a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4v-6z"></path>
    </svg>
  );
}

function ArrowUpDownIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <polyline points="19 12 12 19 5 12"></polyline>
    </svg>
  );
}

function CopyIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
  );
}

function CheckIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
}

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "transactions" | "pnl">("overview");
  const [copiedText, setCopiedText] = useState<string | null>(null);
  
  // Real-time fluctuating mock prices for crypto ticker
  const [prices, setPrices] = useState({
    BTC: 68420.50,
    ETH: 3512.80,
    SOL: 154.35,
  });

  const [tickerDirection, setTickerDirection] = useState({
    BTC: "up",
    ETH: "up",
    SOL: "down",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => {
        const btcDiff = (Math.random() - 0.48) * 60;
        const ethDiff = (Math.random() - 0.49) * 4;
        const solDiff = (Math.random() - 0.5) * 0.5;

        setTickerDirection({
          BTC: btcDiff >= 0 ? "up" : "down",
          ETH: ethDiff >= 0 ? "up" : "down",
          SOL: solDiff >= 0 ? "up" : "down",
        });

        return {
          BTC: +(prev.BTC + btcDiff).toFixed(2),
          ETH: +(prev.ETH + ethDiff).toFixed(2),
          SOL: +(prev.SOL + solDiff).toFixed(2),
        };
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white overflow-hidden">
      
      {/* Background Neon Glowing Meshes */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-cyan-900/20 blur-[120px] pointer-events-none" />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* --- HEADER NAVBAR --- */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 p-0.5 flex items-center justify-center shadow-lg shadow-indigo-500/10">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <SparklesIcon className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              AlphaVault AI
            </span>
          </div>

          {/* Status Indicators (Online, Connected) */}
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2.5 bg-slate-900/60 border border-white/5 px-3.5 py-1.5 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 status-glow-green"></span>
              </span>
              <span className="font-medium">Telegram Bot: <span className="text-emerald-400">Online</span></span>
            </div>
            
            <div className="flex items-center gap-2.5 bg-slate-900/60 border border-white/5 px-3.5 py-1.5 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500 status-glow-green"></span>
              </span>
              <span className="font-medium">Database: <span className="text-cyan-400">Connected</span></span>
            </div>
          </div>

          {/* CTA Header Button */}
          <div className="flex items-center gap-3">
            <a
              href="#demo-telegram"
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Cara Pakai
            </a>
            <a
              href="https://t.me/AlphaVaultAIBot"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 shadow-md shadow-indigo-500/10 hover:shadow-indigo-500/20 active:scale-95"
            >
              <TelegramIcon className="w-4 h-4" />
              <span>Mulai Sekarang</span>
            </a>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 relative">
        
        {/* Mobile Status Indicators */}
        <div className="flex md:hidden flex-wrap items-center justify-center gap-3 mb-8 text-xs">
          <div className="flex items-center gap-2 bg-slate-900 border border-white/5 px-3 py-1.5 rounded-full">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            <span>Telegram Bot: <span className="text-emerald-400 font-medium">Online</span></span>
          </div>
          <div className="flex items-center gap-2 bg-slate-900 border border-white/5 px-3 py-1.5 rounded-full">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-500"></span>
            </span>
            <span>Database: <span className="text-cyan-400 font-medium">Connected</span></span>
          </div>
        </div>

        <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wide">
            ⚡ AI-powered Portfolio Intelligence
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            Kecerdasan Portofolio Kripto{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Bertenaga AI & Telegram
            </span>
          </h1>
          
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            AI-powered Crypto Portfolio Intelligence Platform. Solusi praktis dan instan untuk memantau saldo, 
            mencatat transaksi buy/sell, serta menganalisis profit & loss aset kripto Anda secara real-time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="https://t.me/AlphaVaultAIBot"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-xl font-bold transition-all duration-300 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              <TelegramIcon className="w-5 h-5" />
              Hubungkan ke AlphaVault AI
            </a>
            
            <a
              href="#interactive-demo"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900/80 hover:bg-slate-900 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white px-8 py-3.5 rounded-xl font-bold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <ChartIcon className="w-5 h-5 text-indigo-400" />
              Coba Demo Dashboard
            </a>
          </div>
        </div>

        {/* --- LIVE MARKET PRICE TICKER (FINTECH ACCENT) --- */}
        <div className="max-w-4xl mx-auto mb-16 px-4">
          <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-6 crypto-glow-indigo">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-semibold uppercase tracking-wider text-xs">Simulasi AI Market Ticker (Live):</span>
            </div>
            
            <div className="grid grid-cols-3 w-full md:w-auto gap-4 md:gap-12">
              {/* BTC */}
              <div className="text-center md:text-left">
                <div className="text-xs text-slate-500 font-medium">BTC/USD</div>
                <div className="font-mono font-bold text-sm sm:text-base flex items-center justify-center md:justify-start gap-1">
                  ${prices.BTC.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  <span className={`text-xs ${tickerDirection.BTC === "up" ? "text-emerald-400" : "text-rose-400"}`}>
                    {tickerDirection.BTC === "up" ? "▲" : "▼"}
                  </span>
                </div>
              </div>
              
              {/* ETH */}
              <div className="text-center md:text-left">
                <div className="text-xs text-slate-500 font-medium">ETH/USD</div>
                <div className="font-mono font-bold text-sm sm:text-base flex items-center justify-center md:justify-start gap-1">
                  ${prices.ETH.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  <span className={`text-xs ${tickerDirection.ETH === "up" ? "text-emerald-400" : "text-rose-400"}`}>
                    {tickerDirection.ETH === "up" ? "▲" : "▼"}
                  </span>
                </div>
              </div>
              
              {/* SOL */}
              <div className="text-center md:text-left">
                <div className="text-xs text-slate-500 font-medium">SOL/USD</div>
                <div className="font-mono font-bold text-sm sm:text-base flex items-center justify-center md:justify-start gap-1">
                  ${prices.SOL.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  <span className={`text-xs ${tickerDirection.SOL === "up" ? "text-emerald-400" : "text-rose-400"}`}>
                    {tickerDirection.SOL === "up" ? "▲" : "▼"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- INTERACTIVE FINTECH DASHBOARD WIDGET --- */}
        <section id="interactive-demo" className="max-w-5xl mx-auto mb-28">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold">Simulasi Dashboard Intelijen AlphaVault AI</h2>
            <p className="text-sm text-slate-400 mt-2">
              Visualisasi UI dasbor portofolio cerdas yang disinkronkan langsung dari Telegram Anda.
            </p>
          </div>

          <div className="glass-panel rounded-3xl overflow-hidden border border-white/5 shadow-2xl shadow-indigo-900/20">
            {/* Widget Header Tab */}
            <div className="bg-slate-900/80 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/5">
              <div className="flex items-center gap-2.5">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs text-slate-500 font-mono ml-2">https://app.alphavault.ai/dashboard</span>
              </div>
              
              {/* Tab Switcher */}
              <div className="flex bg-slate-950 p-1 rounded-xl border border-white/5">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "overview"
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <WalletIcon className="w-3.5 h-3.5" />
                  <span>Ikhtisar</span>
                </button>
                <button
                  onClick={() => setActiveTab("transactions")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "transactions"
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <ListIcon className="w-3.5 h-3.5" />
                  <span>Transaksi</span>
                </button>
                <button
                  onClick={() => setActiveTab("pnl")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "pnl"
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <TrendingUpIcon className="w-3.5 h-3.5" />
                  <span>Analisis</span>
                </button>
              </div>
            </div>

            {/* Widget Body Content */}
            <div className="p-6 sm:p-8 min-h-[350px] bg-slate-950/40">
              
              {/* --- TAB 1: OVERVIEW --- */}
              {activeTab === "overview" && (
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Balance Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    
                    <div className="bg-slate-900/60 border border-white/5 p-5 rounded-2xl">
                      <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Nilai Portofolio</div>
                      <div className="text-2xl sm:text-3xl font-mono font-extrabold mt-2 text-white">$12,450.80</div>
                      <div className="text-xs font-semibold text-emerald-400 mt-2 flex items-center gap-1">
                        <span>+$1,540.20 (24h)</span>
                        <span className="bg-emerald-500/10 px-1.5 py-0.5 rounded text-[10px]">+14.10%</span>
                      </div>
                    </div>
                    
                    <div className="bg-slate-900/60 border border-white/5 p-5 rounded-2xl">
                      <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Keuntungan Bersih (PnL)</div>
                      <div className="text-2xl sm:text-3xl font-mono font-extrabold mt-2 text-emerald-400">+$2,145.40</div>
                      <div className="text-xs font-semibold text-slate-400 mt-2">
                        ROI Total: <span className="text-emerald-400">+20.82%</span>
                      </div>
                    </div>

                    <div className="bg-slate-900/60 border border-white/5 p-5 rounded-2xl">
                      <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Koin Teratas</div>
                      <div className="text-xl sm:text-2xl font-bold mt-2 text-white flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-[10px] text-slate-950 font-bold">BTC</span>
                        <span>Bitcoin (55.0%)</span>
                      </div>
                      <div className="text-xs text-slate-400 mt-2">
                        Nilai: <span className="font-mono text-white">$6,847.94</span>
                      </div>
                    </div>
                  </div>

                  {/* Asset Allocation & Performance visual representation */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    
                    {/* Progress Allocation Bars */}
                    <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl space-y-4">
                      <h3 className="text-sm font-bold text-slate-300">Alokasi Aset Kripto</h3>
                      
                      <div className="space-y-3.5">
                        {/* BTC */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded bg-indigo-500" />
                              Bitcoin (BTC)
                            </span>
                            <span className="font-mono text-slate-300">55.0% ($6,847.94)</span>
                          </div>
                          <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-indigo-500 h-full rounded-full" style={{ width: "55%" }}></div>
                          </div>
                        </div>

                        {/* ETH */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded bg-cyan-400" />
                              Ethereum (ETH)
                            </span>
                            <span className="font-mono text-slate-300">30.0% ($3,735.24)</span>
                          </div>
                          <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-cyan-400 h-full rounded-full" style={{ width: "30%" }}></div>
                          </div>
                        </div>

                        {/* SOL */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded bg-emerald-400" />
                              Solana (SOL)
                            </span>
                            <span className="font-mono text-slate-300">15.0% ($1,867.62)</span>
                          </div>
                          <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-emerald-400 h-full rounded-full" style={{ width: "15%" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Chart Mock Visual */}
                    <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-slate-300">Grafik Kinerja (7 Hari Terakhir)</h3>
                        <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">Bullish</span>
                      </div>
                      
                      {/* Interactive CSS SVG Area Chart */}
                      <div className="h-32 w-full relative pt-2">
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 30" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                            </linearGradient>
                          </defs>
                          {/* Grid lines */}
                          <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                          <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                          
                          {/* Area path */}
                          <path
                            d="M0,25 Q15,22 30,18 T60,10 T85,15 T100,5 L100,30 L0,30 Z"
                            fill="url(#chart-grad)"
                          />
                          
                          {/* Line path */}
                          <path
                            d="M0,25 Q15,22 30,18 T60,10 T85,15 T100,5"
                            fill="none"
                            stroke="#6366f1"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                          
                          {/* Points */}
                          <circle cx="100" cy="5" r="1.5" fill="#22c55e" />
                          <circle cx="60" cy="10" r="1" fill="#6366f1" />
                        </svg>
                        
                        {/* Tooltip Hover Overlay */}
                        <div className="absolute top-2 right-4 bg-slate-900 border border-indigo-500/30 px-2 py-1 rounded text-[10px] font-mono shadow-md">
                          Minggu: $12,450
                        </div>
                      </div>
                      
                      <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono">
                        <span>Senin</span>
                        <span>Rabu</span>
                        <span>Jumat</span>
                        <span>Hari Ini</span>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* --- TAB 2: TRANSACTIONS --- */}
              {activeTab === "transactions" && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-300">Riwayat Transaksi Terbaru</h3>
                    <span className="text-[10px] text-slate-400">Total Transaksi: 24</span>
                  </div>

                  <div className="divide-y divide-white/5 overflow-hidden rounded-xl border border-white/5 bg-slate-900/20">
                    
                    {/* Item 1 */}
                    <div className="flex items-center justify-between p-4 hover:bg-slate-900/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs">
                          BUY
                        </div>
                        <div>
                          <div className="text-sm font-bold flex items-center gap-1.5">
                            Beli BTC (Bitcoin)
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">TG Command</span>
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">DCA - Transaksi Berhasil</div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm font-bold text-emerald-400 font-mono">+0.0500 BTC</div>
                        <div className="text-xs text-slate-500 mt-0.5 font-mono">@ $67,200.00 (Total: $3,360.00)</div>
                      </div>
                    </div>

                    {/* Item 2 */}
                    <div className="flex items-center justify-between p-4 hover:bg-slate-900/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs">
                          BUY
                        </div>
                        <div>
                          <div className="text-sm font-bold flex items-center gap-1.5">
                            Beli SOL (Solana)
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">TG Command</span>
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">Alokasi Cadangan</div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm font-bold text-emerald-400 font-mono">+12.00 SOL</div>
                        <div className="text-xs text-slate-500 mt-0.5 font-mono">@ $150.00 (Total: $1,800.00)</div>
                      </div>
                    </div>

                    {/* Item 3 */}
                    <div className="flex items-center justify-between p-4 hover:bg-slate-900/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 font-bold text-xs">
                          SELL
                        </div>
                        <div>
                          <div className="text-sm font-bold flex items-center gap-1.5">
                            Jual ETH (Ethereum)
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">TG Command</span>
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">Ambil Profit Parsial</div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm font-bold text-rose-400 font-mono">-0.5000 ETH</div>
                        <div className="text-xs text-slate-500 mt-0.5 font-mono">@ $3,600.00 (Total: $1,800.00)</div>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* --- TAB 3: PROFIT/LOSS ANALYSIS --- */}
              {activeTab === "pnl" && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="text-sm font-bold text-slate-300">Analisis Kinerja & Harga Rata-rata Beli (DCA)</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Performance Metrics Table */}
                    <div className="bg-slate-900/40 border border-white/5 rounded-2xl overflow-hidden">
                      <div className="bg-slate-900/80 px-4 py-3 text-xs font-bold text-slate-400 border-b border-white/5">
                        Ringkasan Aset Aktif
                      </div>
                      
                      <div className="p-4 space-y-3.5">
                        
                        {/* BTC stats */}
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded bg-indigo-500" />
                              BTC (Bitcoin)
                            </div>
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5">Rata-rata: $65,420.00</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-bold font-mono text-emerald-400">+$414.70</div>
                            <div className="text-[10px] text-slate-400 mt-0.5 font-mono">ROI: +3.05%</div>
                          </div>
                        </div>

                        {/* ETH stats */}
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded bg-cyan-400" />
                              ETH (Ethereum)
                            </div>
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5">Rata-rata: $3,350.00</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-bold font-mono text-emerald-400">+$181.56</div>
                            <div className="text-[10px] text-slate-400 mt-0.5 font-mono">ROI: +5.07%</div>
                          </div>
                        </div>

                        {/* SOL stats */}
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded bg-emerald-400" />
                              SOL (Solana)
                            </div>
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5">Rata-rata: $142.50</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-bold font-mono text-emerald-400">+$142.20</div>
                            <div className="text-[10px] text-slate-400 mt-0.5 font-mono">ROI: +6.87%</div>
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Unrealized vs Realized Breakdown Card */}
                    <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl space-y-4 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="text-xs font-medium text-slate-500">Kalkulasi Keuntungan</div>
                        <div className="text-sm font-bold text-slate-300">Rincian Realized vs Unrealized</div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-400">Unrealized P&L (Floating):</span>
                          <span className="font-mono text-emerald-400">+$738.46</span>
                        </div>
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-400">Realized P&L (Diambil):</span>
                          <span className="font-mono text-emerald-400">+$1,406.94</span>
                        </div>
                        <div className="border-t border-white/5 pt-2 flex justify-between text-sm font-bold">
                          <span className="text-white">Total Keuntungan Bersih:</span>
                          <span className="font-mono text-emerald-400">+$2,145.40</span>
                        </div>
                      </div>

                      <div className="bg-indigo-950/20 border border-indigo-900/30 p-3 rounded-xl text-[11px] text-indigo-300 leading-relaxed">
                        ℹ️ <strong>Analisis AlphaVault AI:</strong> Rata-rata investasi Anda terdistribusi aman dengan bobot terbesar di BTC. Disarankan untuk menambah alokasi stablecoin untuk mitigasi volatilitas.
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          </div>
        </section>

        {/* --- SECTION: FITUR UTAMA (3 CARDS) --- */}
        <section className="mb-28">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Fitur Unggulan AlphaVault AI</h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Nikmati analisis cerdas dan kemudahan mengelola portofolio investasi kripto secara lengkap langsung dari aplikasi chatting favorit Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Portfolio Tracking */}
            <div className="glass-panel glass-panel-hover p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-bl-[50px] group-hover:bg-indigo-500/15 transition-colors duration-300" />
              
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center mb-6 text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                <WalletIcon className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold mb-3 text-white">AI-Powered Tracking</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Pantau total saldo, sebaran aset secara real-time, dan biarkan AI kami mengelompokkan tingkat risiko serta memberikan metrik diversifikasi portofolio secara otomatis.
              </p>
              
              <ul className="text-xs text-slate-400 space-y-2 font-medium">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> Total Valuasi Real-Time
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> Diagram Alokasi Persentase Cerdas
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> Skor Risiko Portofolio oleh AI
                </li>
              </ul>
            </div>

            {/* Card 2: Transaction Recording */}
            <div className="glass-panel glass-panel-hover p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-bl-[50px] group-hover:bg-cyan-500/15 transition-colors duration-300" />
              
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center mb-6 text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                <ArrowUpDownIcon className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold mb-3 text-white">Instant Log Entry</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Catat transaksi pembelian (Buy), penjualan (Sell), transfer, maupun penarikan koin dengan perintah chatting singkat yang instan dan aman. Data langsung sinkron dengan aman.
              </p>

              <ul className="text-xs text-slate-400 space-y-2 font-medium">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> Format Command Telegram Sederhana
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> Log Transaksi Instan & Transparan
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> Mendukung Penuh Riwayat DCA
                </li>
              </ul>
            </div>

            {/* Card 3: Profit Analysis */}
            <div className="glass-panel glass-panel-hover p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-bl-[50px] group-hover:bg-emerald-500/15 transition-colors duration-300" />
              
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                <TrendingUpIcon className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold mb-3 text-white">AI Intelligence Analysis</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Dapatkan analisis harga rata-rata beli (DCA), floating P&L, realized profit, serta insights bertenaga AI untuk membantu Anda mengambil keputusan investasi yang cerdas.
              </p>

              <ul className="text-xs text-slate-400 space-y-2 font-medium">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> Kalkulasi Rata-rata DCA Otomatis
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> Laporan ROI Berbasis Aset & Portofolio
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> AI Insights & Rekomendasi Portofolio
                </li>
              </ul>
            </div>

          </div>
        </section>

        {/* --- SECTION: TELEGRAM SIMULATOR --- */}
        <section id="demo-telegram" className="max-w-4xl mx-auto mb-28">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <h2 className="text-3xl font-extrabold">Kemudahan AlphaVault AI di Telegram</h2>
            <p className="text-slate-400 text-sm">
              Kirim pesan teks sederhana ke asisten AI kami untuk mencatat transaksi dan menganalisis portofolio secara otomatis.
            </p>
          </div>

          <div className="glass-panel rounded-3xl border border-white/5 shadow-xl relative overflow-hidden">
            
            {/* Telegram Header */}
            <div className="bg-slate-900 px-6 py-4 flex items-center gap-4 border-b border-white/5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                AV
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">AlphaVault AI</h3>
                <p className="text-[11px] text-emerald-400 flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  AI aktif sekarang
                </p>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="p-6 space-y-6 bg-slate-950/20 min-h-[360px] flex flex-col justify-end">
              
              {/* User Message 1 */}
              <div className="flex flex-col items-end space-y-1.5">
                <span className="text-[10px] text-slate-500 mr-2">Hari ini, 14:02</span>
                <div className="bg-indigo-600 text-white rounded-2xl rounded-tr-none px-4 py-2.5 max-w-[80%] text-sm font-medium shadow-md shadow-indigo-600/5">
                  /beli btc 0.05 67200
                </div>
              </div>

              {/* Bot Message 1 */}
              <div className="flex flex-col items-start space-y-1.5">
                <span className="text-[10px] text-slate-500 ml-2">AlphaVault AI • 14:02</span>
                <div className="bg-slate-900 border border-white/5 text-slate-200 rounded-2xl rounded-tl-none p-4 max-w-[85%] text-sm leading-relaxed shadow-sm font-mono whitespace-pre-wrap">
                  ✅ <strong>Transaksi Berhasil Dicatat!</strong>
                  {"\n"}-------------------------------
                  {"\n"}📂 Aset: <strong>BTC (Bitcoin)</strong>
                  {"\n"}📥 Tipe: <strong>Pembelian (Buy)</strong>
                  {"\n"}🔢 Jumlah: <strong>0.05 BTC</strong>
                  {"\n"}💵 Harga: <strong>$67,200.00</strong>
                  {"\n"}💳 Total: <strong>$3,360.00</strong>
                  {"\n"}-------------------------------
                  {"\n"}📈 <i>Gunakan perintah <strong>/portfolio</strong> untuk analisis portofolio Anda.</i>
                </div>
              </div>

              {/* User Message 2 */}
              <div className="flex flex-col items-end space-y-1.5">
                <span className="text-[10px] text-slate-500 mr-2">Hari ini, 14:03</span>
                <div className="bg-indigo-600 text-white rounded-2xl rounded-tr-none px-4 py-2.5 max-w-[80%] text-sm font-medium shadow-md shadow-indigo-600/5">
                  /portfolio
                </div>
              </div>

              {/* Bot Message 2 */}
              <div className="flex flex-col items-start space-y-1.5">
                <span className="text-[10px] text-slate-500 ml-2">AlphaVault AI • 14:03</span>
                <div className="bg-slate-900 border border-white/5 text-slate-200 rounded-2xl rounded-tl-none p-4 max-w-[85%] text-sm leading-relaxed shadow-sm font-mono whitespace-pre-wrap">
                  📊 <strong>Analisis Portofolio AlphaVault AI</strong>
                  {"\n"}-------------------------------
                  {"\n"}💰 Total Aset: <strong>$12,450.80</strong>
                  {"\n"}📈 P&L (Floating): <span className="text-emerald-400"><strong>+$738.46 (+6.31%)</strong></span>
                  {"\n"}
                  {"\n"}<strong>Distribusi Aset:</strong>
                  {"\n"}• BTC: 0.10 BTC (~$6,842.05) - 55.0%
                  {"\n"}• ETH: 1.06 ETH (~$3,735.24) - 30.0%
                  {"\n"}• SOL: 12.1 SOL (~$1,867.62) - 15.0%
                  {"\n"}-------------------------------
                  {"\n"}⚙️ <i>Ketik <strong>/bantuan</strong> untuk menampilkan daftar perintah lengkap.</i>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* --- SECTION: CARA MEMULAI (STEPS) --- */}
        <section className="mb-20 max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl font-extrabold">Mulai Analisis Portofolio Anda Sekarang</h2>
            <p className="text-slate-400 text-sm">
              Hanya butuh 3 langkah mudah untuk mengintegrasikan investasi kripto Anda dengan kecerdasan portofolio AlphaVault AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            {/* Step 1 */}
            <div className="bg-slate-900/40 border border-white/5 p-8 rounded-2xl relative">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-indigo-600 border-4 border-slate-950 flex items-center justify-center font-bold text-sm text-white">
                1
              </div>
              <h3 className="text-lg font-bold mt-4 mb-2 text-white">Hubungkan Bot</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Buka aplikasi Telegram, lalu cari username <span className="text-indigo-400 font-semibold font-mono">@AlphaVaultAIBot</span> atau klik tombol mulai di situs ini.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-900/40 border border-white/5 p-8 rounded-2xl relative">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-indigo-600 border-4 border-slate-950 flex items-center justify-center font-bold text-sm text-white">
                2
              </div>
              <h3 className="text-lg font-bold mt-4 mb-2 text-white">Kirim /start</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Ketik perintah <span className="text-indigo-400 font-semibold font-mono">/start</span> untuk mengaktifkan asisten AlphaVault AI Anda secara instan.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-900/40 border border-white/5 p-8 rounded-2xl relative">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-indigo-600 border-4 border-slate-950 flex items-center justify-center font-bold text-sm text-white">
                3
              </div>
              <h3 className="text-lg font-bold mt-4 mb-2 text-white">Analisis & Optimalkan</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Catat aset Anda dengan perintah cepat, lalu biarkan asisten AI menganalisis dan memberikan saran optimasi diversifikasi portofolio.
              </p>
            </div>

          </div>

          {/* Quick Command Guide Helper */}
          <div className="mt-12 bg-slate-900/80 border border-white/5 p-6 rounded-2xl max-w-2xl mx-auto space-y-4">
            <h4 className="text-sm font-bold text-slate-300">💡 Panduan Perintah Telegram AlphaVault AI (Klik untuk Salin)</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <button 
                onClick={() => handleCopy("/beli btc 0.05 67200")}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-white/5 hover:border-indigo-500/40 transition-colors text-left group"
              >
                <div className="space-y-0.5">
                  <div className="text-[10px] text-slate-500">Mencatat Pembelian</div>
                  <div className="text-xs font-mono font-bold text-indigo-300">/beli btc 0.05 67200</div>
                </div>
                <div className="text-slate-500 group-hover:text-indigo-400 transition-colors">
                  {copiedText === "/beli btc 0.05 67200" ? <CheckIcon className="text-emerald-400" /> : <CopyIcon />}
                </div>
              </button>

              <button 
                onClick={() => handleCopy("/jual eth 0.5 3600")}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-white/5 hover:border-indigo-500/40 transition-colors text-left group"
              >
                <div className="space-y-0.5">
                  <div className="text-[10px] text-slate-500">Mencatat Penjualan</div>
                  <div className="text-xs font-mono font-bold text-rose-300">/jual eth 0.5 3600</div>
                </div>
                <div className="text-slate-500 group-hover:text-indigo-400 transition-colors">
                  {copiedText === "/jual eth 0.5 3600" ? <CheckIcon className="text-emerald-400" /> : <CopyIcon />}
                </div>
              </button>

              <button 
                onClick={() => handleCopy("/portfolio")}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-white/5 hover:border-indigo-500/40 transition-colors text-left group"
              >
                <div className="space-y-0.5">
                  <div className="text-[10px] text-slate-500">Melihat Ringkasan Aset</div>
                  <div className="text-xs font-mono font-bold text-cyan-300">/portfolio</div>
                </div>
                <div className="text-slate-500 group-hover:text-indigo-400 transition-colors">
                  {copiedText === "/portfolio" ? <CheckIcon className="text-emerald-400" /> : <CopyIcon />}
                </div>
              </button>

              <button 
                onClick={() => handleCopy("/bantuan")}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-white/5 hover:border-indigo-500/40 transition-colors text-left group"
              >
                <div className="space-y-0.5">
                  <div className="text-[10px] text-slate-500">Menampilkan Bantuan</div>
                  <div className="text-xs font-mono font-bold text-emerald-300">/bantuan</div>
                </div>
                <div className="text-slate-500 group-hover:text-indigo-400 transition-colors">
                  {copiedText === "/bantuan" ? <CheckIcon className="text-emerald-400" /> : <CopyIcon />}
                </div>
              </button>

            </div>
          </div>
        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 border-t border-white/5 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 p-0.5 flex items-center justify-center">
              <div className="w-full h-full bg-slate-900 rounded-[6px] flex items-center justify-center">
                <SparklesIcon className="w-4 h-4 text-cyan-400" />
              </div>
            </div>
            <span className="font-bold text-sm tracking-tight text-white">
              AlphaVault AI
            </span>
          </div>

          <div className="text-xs text-slate-500 text-center md:text-left">
            © {new Date().getFullYear()} AlphaVault AI. AI-powered Crypto Portfolio Intelligence Platform.
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400 font-semibold">
            <a href="https://t.me/AlphaVaultAIBot" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Telegram</a>
            <a href="#demo-telegram" className="hover:text-white transition-colors">Dokumentasi</a>
            <a href="#interactive-demo" className="hover:text-white transition-colors">Demo</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
