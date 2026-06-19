import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { Lead } from '../types';
import { ShieldCheck, ArrowRight, CheckCircle, MessageSquare, AlertCircle } from 'lucide-react';

interface LeadFormProps {
  formRef: React.RefObject<HTMLDivElement | null>;
}

export default function LeadForm({ formRef }: LeadFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: 'beginner' as Lead['experience'],
    preferredSlot: 'morning' as Lead['preferredSlot']
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.name.trim()) {
      setError('Please provide your full legal name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please enter a valid personal or business email.');
      return;
    }
    
    // Clean phone number
    const cleanedPhone = formData.phone.replace(/\D/g, '');
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp phone number.');
      return;
    }

    setLoading(true);

    try {
      // Structure the Lead object as defined in types.ts
      const leadEntry: Omit<Lead, 'id'> = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: cleanedPhone,
        experience: formData.experience,
        preferredSlot: formData.preferredSlot,
        status: 'new',
        createdAt: new Date().toISOString(),
        notes: 'Created via main web landing page lead form.'
      };

      // Add to Firestore collection "leads"
      await addDoc(collection(db, 'leads'), leadEntry);
      
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        experience: 'beginner',
        preferredSlot: 'morning'
      });
    } catch (err: any) {
      console.error('Firebase save error:', err);
      setError('Unable to submit your registration. Please check your network connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      ref={formRef}
      className="bg-[#111927] border border-slate-800 rounded-3xl p-6 md:p-10 max-w-xl mx-auto shadow-2xl relative scroll-mt-24 text-white"
      id="lead-capture-container"
    >
      {/* Decorative details */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Success View */}
      {isSuccess ? (
        <div className="flex flex-col items-center text-center py-6 animate-fade-in" id="form-success-wrapper">
          <div className="bg-amber-500/20 border border-amber-500/40 p-4 rounded-full text-amber-400 mb-6 scale-110 animate-pulse">
            <CheckCircle className="w-12 h-12 stroke-[2.5]" />
          </div>

          <h3 className="text-2xl md:text-3xl font-black text-white">Registration Confirmed! 🎉</h3>
          <p className="text-amber-455 text-sm font-semibold uppercase font-mono tracking-widest mt-1">
            seat successfully locked in
          </p>

          <p className="text-slate-350 text-sm md:text-base leading-relaxed mt-4 max-w-md">
            Congratulations! Your registration details have been securely logged in our database. You are now 
            scheduled for the upcoming <span className="text-amber-400 font-bold">No-Code Algo Mentorship</span>.
          </p>

          {/* Action Step 1: Join Whatsapp Community */}
          <div className="bg-[#0A101C] border border-slate-800 p-5 rounded-2xl w-full mt-8 text-left">
            <span className="text-[10px] text-amber-405 font-bold uppercase tracking-widest block font-mono">CRITICAL ACTION REQUIRED</span>
            <h4 className="text-sm font-extrabold text-white mt-1">Join the Live WhatsApp Update Channel</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              All Zoom streaming link invites, daily strategy handouts, and pre-recorded cheat sheet PDFs are distributed exclusively through our closed WhatsApp group.
            </p>
            <a
              href="https://chat.whatsapp.com/LwXWCRhIrcV6YtxGSHFQot"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full bg-amber-500 hover:bg-amber-400 text-[#070B14] font-black text-sm py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition active:scale-95 shadow-lg shadow-amber-500/10 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 fill-[#070B14] stroke-none" />
              <span>Join Closed VIP WhatsApp Channel</span>
            </a>
          </div>

          <button
            onClick={() => setIsSuccess(false)}
            className="text-xs text-slate-500 hover:text-slate-400 transition mt-6 font-medium border border-transparent hover:border-slate-800 px-3 py-1.5 rounded-lg"
          >
            Submit Another Registration
          </button>
        </div>
      ) : (
        /* Original Lead collection Form View */
        <div className="text-left">
          <div className="border-b border-slate-800/80 pb-5 mb-6 text-center sm:text-left">
            <h3 className="text-2xl md:text-3xl font-black text-white flex items-center justify-center sm:justify-start gap-2.5">
              Secure Your Free Seat
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mt-1.5">
              Complete details to register & claim <span className="text-amber-400 font-bold">premium mentorship benefits</span> today.
            </p>
          </div>

          {error && (
            <div className="bg-red-950/40 border border-red-500/20 text-red-300 text-xs py-3 px-4 rounded-xl mb-6 flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span className="font-semibold">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Full Name */}
            <div>
              <label htmlFor="name-input" className="block text-xs font-bold text-slate-300 uppercase tracking-widest font-mono mb-2">
                Full Legal Name *
              </label>
              <input
                id="name-input"
                name="name"
                type="text"
                required
                placeholder="e.g. Rajesh Kumar"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#0A101C] border border-slate-800 focus:border-amber-500/60 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition placeholder-slate-600 focus:shadow-md focus:shadow-amber-500/5 text-white"
              />
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="email-input" className="block text-xs font-bold text-slate-300 uppercase tracking-widest font-mono mb-2">
                Email Address *
              </label>
              <input
                id="email-input"
                name="email"
                type="email"
                required
                placeholder="e.g. rajesh@gmail.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#0A101C] border border-slate-800 focus:border-amber-500/60 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition placeholder-slate-600 focus:shadow-md focus:shadow-amber-500/5 text-white"
              />
            </div>

            {/* WhatsApp Mobile Number */}
            <div>
              <label htmlFor="phone-input" className="block text-xs font-bold text-slate-300 uppercase tracking-widest font-mono mb-2">
                WhatsApp Phone Number *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500 font-mono">+91</span>
                <input
                  id="phone-input"
                  name="phone"
                  type="tel"
                  required
                  placeholder="98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#0A101C] border border-slate-800 focus:border-amber-500/60 rounded-xl pl-14 pr-4 py-3 text-sm font-semibold font-mono outline-none transition placeholder-slate-600 focus:shadow-md focus:shadow-amber-500/5 text-white"
                />
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1.5 leading-normal">
                Double-check number! Live Zoom streaming links are dispatched directly on WhatsApp.
              </p>
            </div>

            {/* Trading Experience Level */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest font-mono mb-2">
                Current Trading Experience *
              </label>
              <div className="grid grid-cols-2 gap-2.5 mx-auto w-full">
                {[
                  { key: 'beginner', label: 'Complete Beginner (Zero Trades)' },
                  { key: 'intermediate', label: 'Technical Analysis (Basic)' },
                  { key: 'active', label: 'Active Intraday Stock Trader' },
                  { key: 'options', label: 'Trade Option Derivatives' }
                ].map((exp) => (
                  <button
                    key={exp.key}
                    type="button"
                    onClick={() => setFormData({ ...formData, experience: exp.key as Lead['experience'] })}
                    className={`p-3.5 rounded-xl border text-xs font-bold text-left leading-snug transition-all ${
                      formData.experience === exp.key
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-[#0A101C] border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {exp.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Live Time Slots */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest font-mono mb-2">
                Preferred Live Time Slot *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mx-auto w-full">
                {[
                  { key: 'morning', label: 'Morning Slot (10 AM - 12:30 PM)' },
                  { key: 'evening', label: 'Evening Slot (06 PM - 08:30 PM)' }
                ].map((slot) => (
                  <button
                    key={slot.key}
                    type="button"
                    onClick={() => setFormData({ ...formData, preferredSlot: slot.key as Lead['preferredSlot'] })}
                    className={`p-3.5 rounded-xl border text-xs font-bold text-left leading-snug transition-all ${
                      formData.preferredSlot === slot.key
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-[#0A101C] border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Action Block */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-slate-700 disabled:text-slate-500 text-[#070B14] font-black text-sm md:text-base py-4.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20 active:scale-[0.98] transition-all cursor-pointer mt-3 disabled:opacity-50"
              id="form-submit-btn"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>CONFIRM MY ENROLLMENT</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </>
              )}
            </button>

            {/* Regulatory standard statement */}
            <div className="flex items-start gap-2 justify-center text-[10px] text-slate-500 leading-relaxed text-center mt-2 font-mono">
              <ShieldCheck className="w-4 h-4 text-amber-400/80 fill-amber-400/5 shrink-0 mt-0.5" />
              <span>We absolutely hate spam. Your personal contact details are securely protected via Firebase TLS protocols and accessed only by your verified coach representatives.</span>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
