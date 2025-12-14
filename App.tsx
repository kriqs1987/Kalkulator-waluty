import React, { useState, useEffect, useCallback } from 'react';
import { Currency, HistoricalDataPoint } from './types';
import { fetchCurrentRate, fetchHistoricalData } from './services/geminiService';
import CurrencySelector from './components/CurrencySelector';
import HistoryChart from './components/HistoryChart';
import { ArrowRightLeft, RefreshCw, TrendingUp, WifiOff } from 'lucide-react';

const App: React.FC = () => {
  const [amount, setAmount] = useState<number>(100);
  const [fromCurrency, setFromCurrency] = useState<Currency>(Currency.PLN);
  const [toCurrency, setToCurrency] = useState<Currency>(Currency.MAD);
  
  const [rate, setRate] = useState<number | null>(null);
  
  const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>([]);
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);

  const refreshData = useCallback(async () => {
    setIsLoading(true);
    setIsChartLoading(true);
    setRate(null);

    try {
      // Fetch current rate (fixed)
      const rateData = await fetchCurrentRate(fromCurrency, toCurrency);
      setRate(rateData.rate);

      // Fetch history 
      setIsLoading(false); 
      
      const history = await fetchHistoricalData(fromCurrency, toCurrency);
      setHistoricalData(history);
    } catch (e) {
      console.error("Failed to refresh data", e);
      setIsLoading(false);
    } finally {
      setIsChartLoading(false);
      setIsLoading(false);
    }
  }, [fromCurrency, toCurrency]);

  // Initial fetch
  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const convertedAmount = rate ? (amount * rate).toFixed(2) : '---';

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-8 flex flex-col items-center">
      
      <header className="mb-8 text-center max-w-xl">
        <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm mb-4 border border-slate-200">
            <TrendingUp className="text-emerald-600 w-8 h-8" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight mb-2">
          Waluto<span className="text-emerald-600">Gen</span>
        </h1>
        <p className="text-slate-500">
          Kalkulator walutowy <span className="font-semibold text-slate-700 bg-slate-200 px-2 py-0.5 rounded text-sm">OFFLINE</span> dla <span className="font-semibold text-slate-700">PLN</span>, <span className="font-semibold text-slate-700">MAD</span> i <span className="font-semibold text-slate-700">EUR</span>.
        </p>
      </header>

      <main className="w-full max-w-lg">
        {/* Converter Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200 overflow-hidden border border-slate-200 relative">
          
          {/* Top Bar / Refresh */}
          <div className="px-6 pt-6 flex justify-between items-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <WifiOff size={14} /> Tryb Offline
            </span>
            <button 
                onClick={refreshData}
                disabled={isLoading}
                className={`p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-400 hover:text-emerald-600 ${isLoading ? 'animate-spin' : ''}`}
                title="Odśwież przeliczenie"
            >
                <RefreshCw size={18} />
            </button>
          </div>

          <div className="p-6 pt-2 space-y-6">
            
            {/* Amount Input */}
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">Kwota</label>
              <div className="relative">
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full bg-slate-50 border-none rounded-xl py-4 px-4 text-3xl font-bold text-slate-800 focus:ring-2 focus:ring-emerald-500 transition-all outline-none placeholder-slate-300"
                    placeholder="0.00"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                    {fromCurrency}
                </span>
              </div>
            </div>

            {/* Currency Selectors */}
            <div className="relative grid grid-cols-[1fr,auto,1fr] gap-2 items-end">
                <CurrencySelector 
                    label="Z Waluty" 
                    value={fromCurrency} 
                    onChange={setFromCurrency} 
                />
                
                <button 
                    onClick={handleSwap}
                    className="mb-2 p-3 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:scale-105 transition-all shadow-sm z-10 mx-auto"
                >
                    <ArrowRightLeft size={20} />
                </button>

                <CurrencySelector 
                    label="Na Walutę" 
                    value={toCurrency} 
                    onChange={setToCurrency} 
                />
            </div>

            {/* Result Display */}
            <div className="bg-slate-800 rounded-2xl p-6 text-center relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500"></div>
                
                <p className="text-slate-400 text-sm mb-1 font-medium">Wynik konwersji</p>
                <div className="text-4xl sm:text-5xl font-bold text-white tracking-tight break-words">
                   {isLoading ? (
                       <span className="animate-pulse opacity-50">...</span>
                   ) : (
                       <>
                        {convertedAmount} <span className="text-xl text-slate-500 font-normal">{toCurrency}</span>
                       </>
                   )}
                </div>
                
                {rate && (
                    <div className="mt-4 pt-4 border-t border-slate-700 flex justify-center items-center gap-2 text-xs sm:text-sm text-slate-400">
                        <span className="px-2 py-0.5 bg-slate-700 rounded text-slate-300">1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}</span>
                    </div>
                )}
            </div>
            
            {/* Metadata Footer */}
            <div className="flex flex-col gap-2 text-xs text-slate-400 text-center">
                <p className="italic opacity-70 mt-1">
                    Aplikacja korzysta ze stałych kursów wymiany i nie wymaga połączenia z internetem.
                </p>
            </div>
          </div>
        </div>

        {/* Chart Component */}
        <HistoryChart 
            data={historicalData} 
            isLoading={isChartLoading} 
            from={fromCurrency} 
            to={toCurrency} 
        />

      </main>
    </div>
  );
};

export default App;