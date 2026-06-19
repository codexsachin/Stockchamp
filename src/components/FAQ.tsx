import { useState } from 'react';
import { FAQ_DATA } from '../data';
import { ChevronDown, HelpCircle, Search, HelpCircle as QuestionIcon } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // Filter FAQs based on category filter and search query
  const filteredFAQs = FAQ_DATA.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-20 px-4 md:px-8 bg-slate-900 border-t border-slate-950 text-white relative">
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto">
        {/* Title Block */}
        <div className="text-center flex flex-col items-center gap-3 mb-12">
          <span className="text-xs font-black text-emerald-400 uppercase tracking-widest bg-emerald-950/80 border border-emerald-500/20 px-3.5 py-1 rounded-full flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-400 fill-emerald-500/10" />
            <span>COMMON CONCERNS SOLVED</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm md:text-base">
            Everything you need to know about Mandeep Singh's 3-Day Live Mentoring program before locking in.
          </p>
        </div>

        {/* Toolbar: Category Select and Search */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-8 pb-6 border-b border-slate-800">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {[
              { key: 'all', label: 'All Questions' },
              { key: 'general', label: 'Program General' },
              { key: 'requirements', label: 'Requirements' },
              { key: 'fees', label: 'Pricing & Fees' },
              { key: 'support', label: 'Support & Playback' }
            ].map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                  selectedCategory === cat.key
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search filter input */}
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 w-full sm:max-w-[240px]">
            <Search className="w-4 h-4 text-slate-500 shrink-0" />
            <input
              type="text"
              placeholder="Search help topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-xs font-semibold outline-none text-white placeholder-slate-600"
            />
          </div>
        </div>

        {/* Accordion FAQ Grid */}
        <div className="flex flex-col gap-3">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-10 text-slate-500">
              <p>No questions found reflecting your filter. Try another keyword!</p>
            </div>
          ) : (
            filteredFAQs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="bg-slate-950 border border-slate-800/80 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 bg-slate-950 hover:bg-slate-900/60 transition duration-150 cursor-pointer"
                  >
                    <div className="flex gap-3.5 items-center">
                      <QuestionIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-sm md:text-base font-extrabold text-white leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-250 ${
                        isOpen ? 'rotate-180 text-emerald-400' : ''
                      }`}
                    />
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-[500px] border-t border-slate-900' : 'max-h-0'
                    } overflow-hidden`}
                  >
                    <div className="p-6 text-slate-300 text-xs sm:text-sm leading-relaxed text-left bg-slate-950/20">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
