import { BONUSES_DATA } from '../data';
import { FileText, MessageSquare, Calculator, Video, Sparkles, HelpCircle } from 'lucide-react';

export default function BonusGrid() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'FileText':
        return <FileText className="w-5 h-5 text-amber-300" />;
      case 'MessageSquareIcon':
        return <MessageSquare className="w-5 h-5 text-amber-300" />;
      case 'Calculator':
        return <Calculator className="w-5 h-5 text-amber-300" />;
      case 'Video':
        return <Video className="w-5 h-5 text-amber-300" />;
      default:
        return <HelpCircle className="w-5 h-5 text-amber-300" />;
    }
  };

  return (
    <section className="py-20 px-4 md:px-8 bg-slate-950 text-white relative">
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Title Block */}
        <div className="text-center flex flex-col items-center gap-3 mb-12">
          <div className="inline-flex items-center gap-1.5 bg-amber-400/10 border border-amber-400/30 text-amber-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest animate-pulse">
            <Sparkles className="w-4 h-4 fill-amber-300 animate-spin" />
            <span>EXCELLENT VALUED ADDITIONS</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Exclusive Student Bonuses (Worth ₹8,995 for FREE)
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm md:text-base">
            Enroll today to claim these premium interactive trading toolkits immediately after checking in. No charges added.
          </p>
        </div>

        {/* Bonus Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BONUSES_DATA.map((bonus, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 hover:border-amber-400/20 transition-all duration-200 text-left flex flex-col justify-between relative group overflow-hidden"
              id={`bonus-card-${index}`}
            >
              {/* Corner Value Badge */}
              <div className="absolute -top-3 -right-3 w-16 h-16 bg-gradient-to-br from-amber-500/20 to-transparent rounded-full rotate-45" />

              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="bg-amber-400/10 border border-amber-400/20 p-2.5 rounded-xl text-amber-300 shrink-0">
                    {getIcon(bonus.icon)}
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 line-through block leading-none">{bonus.value}</span>
                    <span className="text-emerald-400 font-mono text-xs font-black tracking-widest uppercase">FREE ONCE REGISTERED</span>
                  </div>
                </div>

                <h3 className="text-base font-extrabold text-white leading-snug mb-2 group-hover:text-amber-300 transition duration-150">
                  {bonus.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {bonus.description}
                </p>
              </div>

              <div className="border-t border-slate-800/80 pt-3 mt-4 text-[10px] text-amber-300 font-mono font-bold uppercase tracking-wider text-center select-none">
                🔥 SECURE INCLUDED VALUE
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
