import { useRef, useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Testimonials from './components/Testimonials';
import LeadForm from './components/LeadForm';
import FAQ from './components/FAQ';
import RegistrationModal from './components/RegistrationModal';
import AdminLeadsView from './components/AdminLeadsView';
import {
  ChevronRight,
  Sparkles,
  Users,
  Check,
  ShieldCheck,
  Award
} from 'lucide-react';

export default function App() {
  const formRef = useRef<HTMLDivElement>(null);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState('https://lh3.googleusercontent.com/d/1dLAMAvYM0dLd86XgZMTrJAKtyLKkUmVq');
  const [isAdminView, setIsAdminView] = useState(
    window.location.pathname === '/admin' || 
    window.location.hash === '#/admin' || 
    window.location.search.includes('admin=true')
  );

  useEffect(() => {
    const handleUrlChange = () => {
      setIsAdminView(
        window.location.pathname === '/admin' || 
        window.location.hash === '#/admin' || 
        window.location.search.includes('admin=true')
      );
    };

    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);
    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, []);

  const handleScrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isAdminView) {
    return <AdminLeadsView />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Sticky Header */}
      <Header
        onOpenRegistration={() => setIsRegisterModalOpen(true)}
      />

      {/* Hero Section */}
      <Hero onOpenRegistration={() => setIsRegisterModalOpen(true)} />

      {/* Trust Stats Bar */}
      <section className="bg-[#070B14] border-t border-slate-900/60 py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#111927] border border-slate-800/80 p-6 rounded-2xl text-center shadow-lg hover:border-slate-700/80 transition-all">
            <h3 className="text-3xl font-black text-amber-400 font-sans tracking-tight">100,000+</h3>
            <p className="text-xs text-slate-400 mt-1 font-semibold uppercase tracking-wider">Students Trained</p>
          </div>
          <div className="bg-[#111927] border border-slate-800/80 p-6 rounded-2xl text-center shadow-lg hover:border-slate-700/80 transition-all">
            <h3 className="text-3xl font-black text-amber-400 font-sans tracking-tight">8+ Years</h3>
            <p className="text-xs text-slate-400 mt-1 font-semibold uppercase tracking-wider">In Business</p>
          </div>
          <div className="bg-[#111927] border border-slate-800/80 p-6 rounded-2xl text-center shadow-lg hover:border-slate-700/80 transition-all">
            <h3 className="text-3xl font-black text-amber-400 font-sans tracking-tight flex items-center justify-center gap-1">4.9 ★</h3>
            <p className="text-xs text-slate-400 mt-1 font-semibold uppercase tracking-wider">Course Rating</p>
          </div>
          <div className="bg-[#111927] border border-slate-800/80 p-6 rounded-2xl text-center shadow-lg hover:border-slate-700/80 transition-all">
            <h3 className="text-3xl font-black text-amber-400 font-sans tracking-tight">5,000+</h3>
            <p className="text-xs text-slate-400 mt-1 font-semibold uppercase tracking-wider">Active Community</p>
          </div>
        </div>
      </section>

      {/* About Mandeep Singh Mentorship presentation section */}
      <section className="py-20 px-4 md:px-8 bg-[#070B14] relative overflow-hidden border-t border-slate-900/60">
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Portrait image */}
          <div className="lg:col-span-5 relative w-full flex justify-center" id="about-mentor-card">
            <div className="relative bg-[#111927] border border-slate-800 rounded-[32px] p-2 shadow-2xl w-full max-w-sm overflow-hidden">
              {/* Aspect box for portrait with border badge */}
              <div className="aspect-[4/5] rounded-[26px] overflow-hidden bg-[#0A101C] relative">
                <img
                  src={imgSrc}
                  alt="Mandeep Singh Mentoring"
                  className="w-full h-full object-cover object-top hover:scale-102 transition-all duration-300"
                  referrerPolicy="no-referrer"
                  onError={() => setImgSrc('https://images.unsplash.com/photo-1590086782957-93c06ef217b4?w=600&auto=format&fit=crop&q=80')}
                />
                
                {/* Visual experience badge of Mandeep Singh */}
                <div className="absolute top-4 left-4 bg-amber-500 text-[#070B14] text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg border border-amber-450 uppercase tracking-widest font-mono">
                  Trading Experience: 8+ Years
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Key description pitch details */}
          <div className="lg:col-span-7 flex flex-col gap-5 text-left" id="about-mentor-pitch">
            <span className="text-xs font-black text-amber-400 uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full max-w-fit">
              Trusted No-Code Algo Trading Mentor Mandeep Singh
            </span>

            <h2 className="text-3xl md:text-[44px] font-black text-white tracking-tight leading-[1.15]">
              Learn No-Code Algo Trading With Mandeep Singh
            </h2>

            <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
              Mandeep Singh helps traders build automated trading systems without writing complex code. Through practical live sessions, students learn how to create, test, and deploy algorithmic trading strategies using beginner-friendly no-code tools and frameworks.
            </p>

            <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
              The mentorship focuses on strategy building, risk management, backtesting, automation workflows, and creating disciplined trading systems that can work efficiently across different market conditions.
            </p>

            <div className="mt-2 text-left">
              <button
                onClick={() => setIsRegisterModalOpen(true)}
                className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-[#070B14] font-black text-xs sm:text-sm px-8 py-4.5 rounded-xl flex items-center justify-center gap-2.5 shadow-lg shadow-amber-500/25 active:scale-[0.98] transition-all cursor-pointer"
                id="about-mentor-cta"
              >
                <span>Reserve My Seat</span>
                <ChevronRight className="w-4 h-4 text-[#070B14]" />
              </button>
            </div>
          </div>
        </div>
      </section>      {/* What You Will Learn Module Grid section (Screenshot 4) */}
      <section className="py-24 px-4 md:px-8 bg-[#070B14] border-t border-slate-900 relative overflow-hidden" id="what-you-learn-grid">
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-black text-amber-400 uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full">
              PROGRAM MODULES
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              What You Will Learn?
            </h2>
            <p className="text-slate-400 max-w-xl text-sm md:text-base mt-2">
              Learn how to design, test, and execute algorithmic trading systems without coding.
            </p>
          </div>

          {/* Cards Grid (3x2 on desktop, 1 on mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Card 1 */}
            <div className="bg-[#111927] border border-slate-800/80 p-6 rounded-[24px] flex gap-4 hover:border-amber-500/25 transition-all">
              <div className="p-3 bg-amber-500/10 border border-amber-500/25 text-amber-455 rounded-2xl h-fit shrink-0">
                <Check className="w-5 h-5 text-amber-400 stroke-[3]" />
              </div>
              <div className="text-left">
                <h3 className="text-md sm:text-lg font-extrabold text-white mb-2">Build Systems Without Coding</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Learn how to create automated rule-based trading workflows using modern no-code platforms.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#111927] border border-slate-800/80 p-6 rounded-[24px] flex gap-4 hover:border-amber-500/25 transition-all">
              <div className="p-3 bg-amber-500/10 border border-amber-500/25 text-amber-455 rounded-2xl h-fit shrink-0">
                <Check className="w-5 h-5 text-amber-400 stroke-[3]" />
              </div>
              <div className="text-left">
                <h3 className="text-md sm:text-lg font-extrabold text-white mb-2">Smart Entry & Exit Automation</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Understand how professional traders automate order execution, modern stop-loss targets, and trade management.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#111927] border border-slate-800/80 p-6 rounded-[24px] flex gap-4 hover:border-amber-500/25 transition-all">
              <div className="p-3 bg-amber-500/10 border border-amber-500/25 text-amber-455 rounded-2xl h-fit shrink-0">
                <Check className="w-5 h-5 text-amber-400 stroke-[3]" />
              </div>
              <div className="text-left">
                <h3 className="text-md sm:text-lg font-extrabold text-white mb-2">Risk Management Framework</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Learn institutional-grade risk control and position sizing methods used to protect your trading capital.
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-[#111927] border border-slate-800/80 p-6 rounded-[24px] flex gap-4 hover:border-amber-500/25 transition-all">
              <div className="p-3 bg-amber-500/10 border border-amber-500/25 text-amber-455 rounded-2xl h-fit shrink-0">
                <Check className="w-5 h-5 text-amber-400 stroke-[3]" />
              </div>
              <div className="text-left">
                <h3 className="text-md sm:text-lg font-extrabold text-white mb-2">Strategy Psychology & Discipline</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Discover how systematic rules and automation help permanently remove destructive emotional mistakes.
                </p>
              </div>
            </div>

            {/* Card 5 */}
            <div className="bg-[#111927] border border-slate-800/80 p-6 rounded-[24px] flex gap-4 hover:border-amber-500/25 transition-all">
              <div className="p-3 bg-amber-500/10 border border-amber-500/25 text-amber-455 rounded-2xl h-fit shrink-0">
                <Check className="w-5 h-5 text-amber-400 stroke-[3]" />
              </div>
              <div className="text-left">
                <h3 className="text-md sm:text-lg font-extrabold text-white mb-2">AI & Automation Tools</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Explore top modern tools, real-time trigger platforms, and bridge setups for lightning-fast automation.
                </p>
              </div>
            </div>

            {/* Card 6 */}
            <div className="bg-[#111927] border border-slate-800/80 p-6 rounded-[24px] flex gap-4 hover:border-amber-500/25 transition-all">
              <div className="p-3 bg-amber-500/10 border border-amber-500/25 text-amber-455 rounded-2xl h-fit shrink-0">
                <Check className="w-5 h-5 text-amber-400 stroke-[3]" />
              </div>
              <div className="text-left">
                <h3 className="text-md sm:text-lg font-extrabold text-white mb-2">Live Workflow Demonstration</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Watch a live trading workflow, connection bridge, and live execution setups explained step-by-step.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Success Stories testimonials */}
      <Testimonials />

      {/* Interactive Lead captures and form section */}
      <section className="py-24 px-4 md:px-8 bg-[#070B14] relative border-t border-slate-900" id="registration-lead-form">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/20 to-transparent pointer-events-none" />
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left panel pitch details */}
          <div className="lg:col-span-6 text-left flex flex-col gap-6" id="lead-form-pitch">
            <span className="text-xs font-black text-amber-400 uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full max-w-fit">
              ⚡ LIVE AUTOMATION MASTERCLASS
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-[1.10]">
              Build Your First <br className="hidden sm:inline" />
              No-Code Algo Trader
            </h2>
            <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
              Join the next live masterclass and learn the exact step-by-step process traders use to convert ideas into profitable, automated setups.
            </p>

            <ul className="flex flex-col gap-4 font-semibold mt-2">
              {[
                'Build automated trading setups without any programming logic.',
                'Connect charts to broker terminals using modern API bridges.',
                'Create backtesting and validation workflows for high accuracy.',
                'Inject risk management and automatic stop-losses into systems.',
                'Get private access to the automation scripts & templates.'
              ].map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <div className="w-5 h-5 bg-amber-500/10 text-amber-455 border border-amber-500/20 p-0.5 rounded-md flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3.5]" />
                  </div>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Micro stats indicators */}
            <div className="border-t border-slate-800/80 pt-6 mt-4 flex items-center gap-6">
              <div className="text-left">
                <span className="text-2xl font-black text-white font-mono">100% Free</span>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Registration charge</p>
              </div>
              <div className="w-px h-8 bg-slate-800" />
              <div className="text-left">
                <span className="text-2xl font-black text-white font-mono">Live Zoom</span>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Coaching delivery</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 w-full">
            <LeadForm formRef={formRef} />
          </div>
        </div>
      </section>

      {/* Accordion FAQ block */}
      <FAQ />

      {/* Footer block */}
      <footer className="bg-[#070B14] border-t border-slate-900 py-12 px-4 md:px-8 text-left">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-black text-white tracking-tight uppercase">
                STOCKCHAMP<span className="text-amber-400">.</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-2 max-w-sm font-normal leading-relaxed">
              Educational coaching in algorithmic trading, strategy automation, and risk management. Providing absolute educational trust and premium lead capture systems.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 font-semibold text-xs text-slate-500">
            <span className="text-slate-500 font-medium">© 2026 • All Rights Reserved.</span>
          </div>
        </div>

        {/* Severe Mandatory regulatory disclosure line */}
        <div className="max-w-6xl mx-auto border-t border-slate-950 mt-8 pt-6">
          <p className="text-[10px] text-slate-650 leading-relaxed font-normal">
            Important Disclosure: We provide educational content only. Trading involves financial risk. Past performance does not guarantee future results.
          </p>
        </div>
      </footer>

      {/* Registration popup modal */}
      <RegistrationModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
      />
    </div>
  );
}
