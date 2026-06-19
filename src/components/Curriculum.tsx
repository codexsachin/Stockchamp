import { useState } from 'react';
import { CURRICULUM_DATA } from '../data';
import { CheckCircle2, Clock, Award, ShieldAlert, Sparkles } from 'lucide-react';

interface CurriculumProps {
  onScrollToForm: () => void;
}

export default function Curriculum({ onScrollToForm }: CurriculumProps) {
  const [activeDay, setActiveDay] = useState<number>(1);

  const currentDayData = CURRICULUM_DATA.find((item) => item.day === activeDay) || CURRICULUM_DATA[0];

  return (
    <section className="py-20 px-4 md:px-8 bg-slate-950 text-white border-t border-slate-900/60 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto">
        {/* Title Block */}
        <div className="text-center flex flex-col items-center gap-3 mb-12">
          <span className="text-xs font-black text-emerald-400 uppercase tracking-widest bg-emerald-950/80 border border-emerald-500/20 px-3.5 py-1 rounded-full">
            FULL SYLLABUS OVERVIEW
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            The Complete 3-Day Curriculum
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm md:text-base">
            No complex coding. No fancy indicators. Just highly practical, systematic logic structured specifically for 
            no-code algorithmic trading. Here is what we will build together:
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center flex-wrap gap-2 md:gap-3 mb-8">
          {CURRICULUM_DATA.map((dayItem) => (
            <button
              key={dayItem.day}
              onClick={() => setActiveDay(dayItem.day)}
              className={`py-3 px-6 rounded-2xl font-bold text-sm md:text-base transition-all duration-150 flex items-center gap-2 border ${
                activeDay === dayItem.day
                  ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              <div className={`w-6 h-6 rounded-lg text-xs flex items-center justify-center font-bold font-mono ${
                activeDay === dayItem.day ? 'bg-slate-950 text-emerald-400' : 'bg-slate-950 text-slate-400'
              }`}>
                D{dayItem.day}
              </div>
              <span>Day {dayItem.day}: {dayItem.title.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Selected Tab Content Area */}
        <div className="bg-slate-900/60 border border-slate-800/85 rounded-3xl p-6 md:p-10 text-left transition-all duration-300">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6 mb-6">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span className="text-xs bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded-md font-mono font-bold uppercase border border-emerald-500/10">
                  DAY {currentDayData.day} MASTERCLASS
                </span>
                {currentDayData.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs bg-slate-950 text-slate-400 px-2 py-0.5 rounded-md font-semibold">
                    #{tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">
                {currentDayData.title}
              </h3>
              <p className="text-slate-400 text-sm mt-1">{currentDayData.subtitle}</p>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 shrink-0">
              <Clock className="w-4 h-4 text-amber-300" />
              <span className="text-xs font-bold text-slate-300 font-mono">{currentDayData.duration}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left Content: Lesson Topics list */}
            <div className="md:col-span-7 flex flex-col gap-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">CORE SESSION MODULES</h4>
              
              <ul className="flex flex-col gap-3.5">
                {currentDayData.topics.map((topic, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-300 text-sm md:text-base leading-relaxed">
                    <span className="bg-emerald-500/15 p-1 rounded-full text-emerald-400 shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 fill-emerald-500/20 stroke-[2.5]" />
                    </span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Content: Specific Outcomes Action Card */}
            <div className="md:col-span-5 bg-slate-950 border border-slate-800/80 p-6 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-full blur-xl" />
              
              <div className="flex items-center gap-2 mb-3">
                <Award className="w-5 h-5 text-amber-300" />
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">EXPECTED ACTIONABLE OUTCOME</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-normal bg-slate-900/40 p-4 rounded-xl border border-slate-900">
                {currentDayData.outcome}
              </p>

              {/* Bonus tag indicator */}
              <div className="border-t border-slate-900 pt-4 mt-4 text-center">
                <div className="flex items-center gap-1.5 justify-center text-[11px] text-cyan-300 bg-cyan-950/20 border border-cyan-800/10 px-3 py-1 rounded-full font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Interactive Q&A Access on Day {currentDayData.day}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick CTA Reminder inside Syllabus Card */}
          <div className="bg-gradient-to-r from-emerald-950/5 via-emerald-950/20 to-emerald-950/5 border border-emerald-500/10 rounded-2xl p-4 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-left">
              <p className="text-xs font-bold text-yellow-300 uppercase font-mono tracking-widest flex items-center gap-1">
                <ShieldAlert className="w-4 h-4 text-yellow-300" /> STRICT SEAT CAPACITY
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                We maintain active doubt discussions, so total participants are capped.
              </p>
            </div>
            <button
              onClick={onScrollToForm}
              className="bg-slate-950 hover:bg-slate-900 text-emerald-400 hover:text-emerald-300 font-bold text-xs px-4 py-2.5 rounded-xl border border-emerald-500/30 transition shrink-0 active:scale-95"
            >
              Enroll In This Upcoming Batch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
