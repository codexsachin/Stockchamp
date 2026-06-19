import { useState, useEffect } from 'react';
import { Calendar, Users, Star, ArrowDown, Play, Sparkles, TrendingUp, Cpu } from 'lucide-react';

interface HeroProps {
  onOpenRegistration: () => void;
}

export default function Hero({ onOpenRegistration }: HeroProps) {
  const [imgSrc, setImgSrc] = useState('https://lh3.googleusercontent.com/d/1dLAMAvYM0dLd86XgZMTrJAKtyLKkUmVq');
  
  // Set date to 21 June 2026
  const getTomorrowDetails = () => {
    return {
      date: '21 June, 2026',
      day: 'Sunday',
      time: '2:00 PM IST'
    };
  };

  const { date, day, time } = getTomorrowDetails();

  return (
    <section className="relative overflow-hidden bg-[#070B14] text-slate-105 pt-16 pb-24 px-4 md:px-8">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-emerald-500/5 rounded-full blur-[140px] -translate-y-1/2 -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-amber-500/5 rounded-full blur-[140px] -z-10" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Copy & Core Action */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left" id="hero-pitch-container">
          
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3 py-1.5 rounded-full max-w-fit text-xs font-bold uppercase tracking-wider shadow-sm">
            <span>NISM CERTIFIED & CFA QUALIFIED</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-black tracking-tight leading-[1.10] text-white">
            Master <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300">
              No Code Algo
            </span> <br />
            Trading Setups
          </h1>

          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-normal">
            Learn how traders are building automated trading systems without coding using modern no-code tools, smart execution frameworks, and rule-based trading strategies.
          </p>

          {/* 3 boxes side by side */}
          <div className="grid grid-cols-3 gap-3 md:gap-4 my-2">
            <div className="bg-[#121B2C] border border-slate-800/80 p-3 sm:p-4 rounded-xl text-left">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">DATE</p>
              <p className="text-xs sm:text-sm font-extrabold text-white mt-1">{date}</p>
            </div>

            <div className="bg-[#121B2C] border border-slate-800/80 p-3 sm:p-4 rounded-xl text-left">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">TIME</p>
              <p className="text-xs sm:text-sm font-extrabold text-white mt-1">{time}</p>
            </div>

            <div className="bg-[#121B2C] border border-slate-800/80 p-3 sm:p-4 rounded-xl text-left">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">DAY</p>
              <p className="text-xs sm:text-sm font-extrabold text-white mt-1">{day}</p>
            </div>
          </div>

          {/* Yellow CTA Button */}
          <div className="mt-2 text-left">
            <button
              onClick={onOpenRegistration}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-[#070B14] font-black text-sm sm:text-base px-10 py-4.5 rounded-xl flex items-center justify-center gap-3 shadow-xl shadow-amber-500/20 active:scale-[0.98] transition-all cursor-pointer"
              id="hero-main-cta"
            >
              <span>Register Free Masterclass</span>
              <Play className="w-4 h-4 fill-[#070B14] stroke-[#070B14]" />
            </button>
          </div>
        </div>

        {/* Right Column: Mandeep Singh Portrait Card */}
        <div className="lg:col-span-5 relative w-full flex flex-col justify-center" id="hero-profile-card">
          <div className="relative bg-[#111927] border border-slate-800 rounded-[32px] p-2 shadow-2xl w-full max-w-sm mx-auto overflow-hidden">
            {/* Aspect box for portrait */}
            <div className="aspect-[4/5] w-full rounded-[26px] overflow-hidden bg-[#0A101C] relative">
              <img
                src={imgSrc}
                alt="Mandeep Singh"
                className="w-full h-full object-cover object-top scale-105"
                referrerPolicy="no-referrer"
                onError={() => setImgSrc('https://images.unsplash.com/photo-1590086782957-93c06ef217b4?w=600&auto=format&fit=crop&q=80')}
              />
              
              {/* Subtle visual gradient on bottom of image */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#111927] via-[#111927]/60 to-transparent pointer-events-none" />
              
              {/* Live Status watermark */}
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono tracking-widest text-emerald-400 font-bold uppercase border border-emerald-500/20">
                LIVE CLASS
              </div>
            </div>

            {/* Ratings floating bar */}
            <div className="bg-[#090E17]/90 backdrop-blur-md border border-slate-800/80 rounded-2xl p-3.5 absolute bottom-5 left-5 right-5 text-left flex flex-col gap-0.5 shadow-xl">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Avg. Student Rating</span>
              <div className="flex items-center justify-between">
                <span className="text-lg font-black text-white">4.9</span>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
