import { Star, ShieldAlert, BadgeCheck } from 'lucide-react';

const PROP_TESTIMONIALS = [
  {
    id: 't1',
    name: 'Arjun Kapoor',
    city: 'Mumbai',
    initials: 'AK',
    bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    badge: 'FUNDED TRADER',
    content: 'Challenge Masterclass taught me the exact prop firm rules I was missing.',
    rating: 5
  },
  {
    id: 't2',
    name: 'Priya Sharma',
    city: 'Bengaluru',
    initials: 'PS',
    bg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    badge: '100K EVALUATION PASS',
    content: 'Framework for drawdown management completely changed how I approach trading.',
    rating: 5
  },
  {
    id: 't3',
    name: 'Rahul Verma',
    city: 'Delhi',
    initials: 'RV',
    bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    badge: 'CONSISTENT PAYOUT',
    content: 'The live mock challenges with mentor feedback are game-changing.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 md:px-8 bg-[#070B14] border-t border-slate-900 relative overflow-hidden text-white">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Title Block */}
        <div className="text-center flex flex-col items-center gap-3 mb-12">
          <span className="text-xs font-black text-amber-400 uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full">
            REAL STUDENT REVIEWS
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Student Testimonials
          </h2>
          <p className="text-slate-400 max-w-xl text-sm md:text-base mt-1">
            Real feedback from traders who successfully passed evaluations and developed robust risk discipline.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROP_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#111927] border border-slate-800/80 rounded-2xl p-6 text-left hover:border-amber-500/20 transition-all duration-205 flex flex-col justify-between group shadow-lg"
            >
              <div>
                {/* Header: Star Rating and Custom Badge */}
                <div className="flex justify-between items-start gap-2 mb-4">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] bg-slate-950/80 text-amber-400 font-mono font-black tracking-widest uppercase px-2.5 py-1 rounded-full border border-amber-500/10">
                    {t.badge}
                  </span>
                </div>

                <p className="text-slate-300 text-sm md:text-base font-medium leading-relaxed mb-6">
                  "{t.content}"
                </p>
              </div>

              {/* User Bio Footer with Initials Block */}
              <div className="flex items-center gap-3 border-t border-slate-800 pt-4 mt-auto">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border ${t.bg} shrink-0 shadow-inner font-mono`}>
                  {t.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1">
                    {t.name}
                    <BadgeCheck className="w-4 h-4 text-emerald-400 fill-emerald-400/25 shrink-0" />
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Essential Risk Disclosure Advisory */}
        <div className="bg-[#111927] border border-slate-800/60 rounded-2xl p-5 mt-10 max-w-4xl mx-auto text-left relative">
          <div className="flex gap-4 items-start sm:items-center">
            <div className="p-2.5 bg-yellow-500/10 text-yellow-300 rounded-xl shrink-0 mt-0.5 sm:mt-0 border border-yellow-500/10">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">FINANCIAL RISK DISCLOSURE ADVISORY</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                Forex and prop firm trading involve substantial financial risks and are not suitable for every investor. The simulated or actual performance results stated here represent exceptional outcomes achieved by committed individuals through disciplined risk parameters. We provide educational concepts and templates only. We are not a registered broker-dealer, financial advisor, or SEBI advisory firm, and we do not guarantee funding challenge success.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
