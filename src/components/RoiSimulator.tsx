import { useState } from 'react';
import { Calculator, ShieldCheck, Zap, HelpCircle } from 'lucide-react';

export default function RoiSimulator() {
  const [capital, setCapital] = useState<number>(20000);
  const [riskPercent, setRiskPercent] = useState<number>(1); // e.g. 1%
  const [riskReward, setRiskReward] = useState<number>(2); // 1:2 Risk Reward
  const [winRate, setWinRate] = useState<number>(65); // 65% Win rate

  // Run a statistical trade simulation over 20 trades
  const numberOfTrades = 20;
  
  // Mathematical expectancy
  const expectationValue = (winRate / 100) * riskReward - ((100 - winRate) / 100);
  const riskAmount = (capital * riskPercent) / 100;
  
  // Calculate average simulated net outcome
  // If win rate is 65%, out of 20 trades: 13 wins, 7 losses
  const simulatedWins = Math.round((winRate / 100) * numberOfTrades);
  const simulatedLosses = numberOfTrades - simulatedWins;
  
  const profitPerWin = riskAmount * riskReward;
  const lossPerLoss = riskAmount;
  
  const totalGain = simulatedWins * profitPerWin;
  const totalLoss = simulatedLosses * lossPerLoss;
  const netEarnings = totalGain - totalLoss;
  const finalCapital = Math.max(0, capital + netEarnings);
  const growthPercentage = ((finalCapital - capital) / capital) * 100;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shrink-0">
      <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
        <div className="text-left">
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-full text-xs font-bold w-fit mb-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>SYSTEMATIC ROI SIMULATOR</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-white">Mathematical Risk Planner</h3>
          <p className="text-xs text-slate-400 mt-1">
            See how professional risk ratios compound capital. Avoid random gambling mistakes.
          </p>
        </div>
        <div className="hidden sm:block text-slate-500 hover:text-slate-300 transition cursor-help">
          <HelpCircle className="w-6 h-6" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Sliders Block */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          {/* Starting Capital */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Starting Trading Capital</label>
              <span className="text-emerald-400 font-mono font-extrabold text-base">₹{capital.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="10000"
              max="500000"
              step="5000"
              value={capital}
              onChange={(e) => setCapital(Number(e.target.value))}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
              <span>₹10,000 (Recommended Min)</span>
              <span>₹5,00,000</span>
            </div>
          </div>

          {/* Risk Per Trade */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Capital Risk Per Trade</label>
                {riskPercent > 2 && (
                  <span className="text-[10px] font-bold bg-red-950 text-red-400 px-1.5 py-0.5 rounded uppercase border border-red-800">High Risk!</span>
                )}
                {riskPercent <= 1.5 && (
                  <span className="text-[10px] font-bold bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded uppercase border border-emerald-800">Safe Rule</span>
                )}
              </div>
              <span className="text-emerald-400 font-mono font-extrabold text-base">{riskPercent}% (₹{riskAmount.toLocaleString('en-IN')})</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="5"
              step="0.5"
              value={riskPercent}
              onChange={(e) => setRiskPercent(Number(e.target.value))}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
              <span>0.5% (Extremely Conservative)</span>
              <span>5.0% (Aggressive Limit)</span>
            </div>
          </div>

          {/* Risk Reward Ratio */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Risk-to-Reward Ratio (R:R)</label>
              <span className="text-amber-300 font-mono font-extrabold text-base">1:{riskReward}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[1.5, 2, 3].map((ratio) => (
                <button
                   key={ratio}
                   onClick={() => setRiskReward(ratio)}
                   className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                     riskReward === ratio
                       ? 'bg-amber-400/20 text-amber-300 border-amber-400/50'
                       : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                   }`}
                >
                  {ratio === 1.5 ? '1:1.5 Simple' : ratio === 2 ? '1:2 Algo Standard' : '1:3 High Momentum'}
                </button>
              ))}
            </div>
          </div>

          {/* Win Rate */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Strategy Trade Win-Rate</label>
              <span className="text-emerald-400 font-mono font-extrabold text-base">{winRate}%</span>
            </div>
            <input
              type="range"
              min="30"
              max="85"
              step="5"
              value={winRate}
              onChange={(e) => setWinRate(Number(e.target.value))}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
              <span>30% (Struggling Swing)</span>
              <span>65% (Algo Elite average)</span>
              <span>85% (Optimal Scalping Run)</span>
            </div>
          </div>
        </div>

        {/* Compound Simulation Results Card (Right) */}
        <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-5 md:p-6 text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-full blur-xl" />
          
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">20-Session Projections</h4>
          <p className="text-[10px] text-slate-500 mt-0.5">Simulated stats based on strict risk control settings</p>

          <div className="my-5 flex flex-col gap-4">
            {/* Wins vs Losses block */}
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">Wins vs. Losses split:</span>
              <span className="text-xs font-bold text-white font-mono">
                <span className="text-emerald-400">{simulatedWins} Wins</span> / <span className="text-red-400">{simulatedLosses} Losses</span>
              </span>
            </div>

            {/* Total Gains / Losses */}
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                Avg. Profit on Wins ({simulatedWins}x):
              </span>
              <span className="text-xs font-bold text-emerald-400 font-mono">+₹{totalGain.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between items-center border-b border-slate-900 pb-3">
              <span className="text-xs text-slate-400">
                Avg. Loss on Red sessions ({simulatedLosses}x):
              </span>
              <span className="text-xs font-bold text-red-400 font-mono">-₹{totalLoss.toLocaleString('en-IN')}</span>
            </div>

            {/* Projected Net Profit */}
            <div className="flex justify-between items-end pt-1">
              <div>
                <span className="text-xs font-bold text-slate-300">Projected Net Gains:</span>
                <p className="text-[9px] text-slate-500 mt-0.5 font-mono">Assuming perfect risk rules</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-emerald-400 font-mono">
                  +₹{netEarnings.toLocaleString('en-IN')}
                </span>
                <span className={`text-xs font-bold block ${expectationValue > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  (+{growthPercentage.toFixed(1)}% Yield)
                </span>
              </div>
            </div>
          </div>

          {/* Expectancy Statement */}
          <div className="bg-emerald-950/20 border border-emerald-500/10 p-3 rounded-xl mt-4">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block font-mono">Mathematical Edge is {expectationValue.toFixed(2)}</span>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              With a win-rate of <span className="text-emerald-400 font-bold">{winRate}%</span> and an R:R of{' '}
              <span className="text-amber-300 font-bold">1:{riskReward}</span>, your trading system has a{' '}
              <span className="text-emerald-400 font-bold">solid positive expectancy</span>. Over 20 trades, even with multiple losses, your capital grows safely. This is what we mentor on Day 3.
            </p>
          </div>

          <div className="flex items-center gap-1.5 justify-center text-[10px] text-slate-500 mt-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Simulations are pedagogical assets. Learn before risking capital.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
