import { useState, useEffect } from 'react';
import { ArrowUpRight, ShieldCheck, Flame, TrendingUp } from 'lucide-react';

interface HeaderProps {
  onOpenRegistration: () => void;
}

export default function Header({ onOpenRegistration }: HeaderProps) {
  const [timeLeft, setTimeLeft] = useState(720); // 12 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 720));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatMinSec = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <header className="w-full flex flex-col sticky top-0 z-50 shadow-md">
      {/* Promotion Bar with Urgency */}
      <div className="bg-gradient-to-r from-red-600 via-amber-600 to-red-600 text-white text-xs md:text-sm py-1.5 px-4 font-semibold flex items-center justify-center gap-1.5 shrink-0 select-none animate-pulse">
        <Flame className="w-4 h-4 text-yellow-300 fill-yellow-300 animate-bounce" />
        <span>LIMITED DISCOUNT OFFER:</span>
        <span className="hidden sm:inline">Normal price ₹1,999 is currently 100% Waived.</span>
        <span className="bg-black/40 px-2 py-0.5 rounded text-yellow-300 font-mono text-center">
          Offer ends in {formatMinSec(timeLeft)}
        </span>
      </div>

      {/* Main Header Row */}
      <div className="bg-[#090E17]/90 backdrop-blur-md border-b border-slate-900/85 py-3.5 px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Logo with Amber Bull Ascent */}
          <div className="bg-amber-500 rounded-lg p-2 text-[#070B14] shadow-lg shadow-amber-500/10">
            <TrendingUp className="w-5 h-5 stroke-[2.5]" id="logo-icon" />
          </div>
          <div>
            <span className="text-xl md:text-2xl font-extrabold tracking-tight text-white flex items-center gap-0.5">
              STOCKCHAMP<span className="text-amber-500">.</span>
            </span>
            <p className="text-[9px] text-amber-400 font-mono tracking-widest uppercase text-left -mt-1 hidden sm:block font-bold">
              NO-CODE ALGO TRADING
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1.5 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/10 px-3.5 py-1.5 rounded-full font-semibold">
            <ShieldCheck className="w-4 h-4 fill-amber-500/10 text-amber-500" />
            <span>Forex & Evaluation Training</span>
          </div>
          <button
            onClick={onOpenRegistration}
            className="bg-amber-500 hover:bg-amber-400 text-[#070B14] font-black text-xs sm:text-sm px-5 py-2.5 rounded-full flex items-center gap-1.5 shadow-lg shadow-amber-500/15 transform active:scale-[0.98] transition-all duration-150 cursor-pointer"
            id="header-cta-btn"
          >
            <span>Book Seat</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </header>
  );
}
