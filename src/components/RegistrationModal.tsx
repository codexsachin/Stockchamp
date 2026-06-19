import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { X, CheckCircle, MessageSquare, AlertCircle } from 'lucide-react';
import { Lead } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    experience: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.name.trim()) {
      setError('Please provide your full legacy name.');
      return;
    }
    
    // Clean phone number
    const cleanedPhone = formData.phone.replace(/\D/g, '');
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!formData.experience) {
      setError('Please select your current trading experience.');
      return;
    }

    setLoading(true);

    try {
      // Structure the Lead object as defined in types.ts
      const leadEntry: Omit<Lead, 'id'> = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: cleanedPhone,
        experience: formData.experience as Lead['experience'],
        preferredSlot: 'evening', // default fallback for simplified registration
        status: 'new',
        createdAt: new Date().toISOString(),
        notes: 'Created via popup Registration Modal.'
      };

      // Add to Firestore collection "leads"
      await addDoc(collection(db, 'leads'), leadEntry);
      
      setIsSuccess(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        experience: ''
      });
    } catch (err: any) {
      console.error('Firebase save error:', err);
      setError('Submission failed. Please check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      {/* Modal Dialog container matching screenshot */}
      <div className="bg-[#101625] border border-slate-800/90 rounded-[28px] w-full max-w-[420px] shadow-2xl relative overflow-hidden text-white flex flex-col p-6 sm:p-7 md:p-8">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          type="button"
          className="absolute top-5 right-5 text-slate-400 hover:text-white transition cursor-pointer p-1 rounded-full hover:bg-slate-800"
          aria-label="Close"
          id="modal-close-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="flex flex-col items-center text-center py-4 animate-fade-in" id="modal-success-screen">
            <div className="bg-amber-500/20 border border-amber-500/40 p-3.5 rounded-full text-amber-400 mb-4 scale-110 animate-pulse">
              <CheckCircle className="w-12 h-12 stroke-[2.5]" />
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-white">Registration Approved! 🎉</h3>
            <p className="text-amber-400 text-xs font-black uppercase font-mono tracking-widest mt-1">
              your seat has been reserved
            </p>

            <p className="text-slate-350 text-xs sm:text-sm leading-relaxed mt-3 max-w-sm">
              We have securely logged your details. You are now scheduled for the upcoming live masterclass.
            </p>

            {/* Action Step: Join WhatsApp Channel */}
            <div className="bg-[#090D16] border border-slate-850 p-4 rounded-xl w-full mt-5 text-left">
              <span className="text-[9px] text-amber-400 font-bold uppercase tracking-widest block font-mono">CRITICAL STEP</span>
              <h4 className="text-xs font-extrabold text-white mt-1">Join the Live WhatsApp Update Group</h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Zoom stream invites, premium strategies cards, and workbook PDFs are dispatched exclusively on WhatsApp.
              </p>
              <a
                href="https://chat.whatsapp.com/LwXWCRhIrcV6YtxGSHFQot"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 w-full bg-amber-500 hover:bg-amber-400 text-[#070B14] font-black text-xs py-3 rounded-lg flex items-center justify-center gap-1.5 transition active:scale-95 shadow-md shadow-amber-500/10 cursor-pointer text-center"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-[#070B14] stroke-none" />
                <span>Join VIP WhatsApp Channel</span>
              </a>
            </div>

            <button
              onClick={() => {
                setIsSuccess(false);
                onClose();
              }}
              className="text-xs text-slate-500 hover:text-slate-400 transition mt-6 font-semibold"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col text-left" id="modal-registration-form">
            <h3 className="text-2xl sm:text-3xl font-black text-white text-left tracking-tight mb-5 leading-none">
              Register Now
            </h3>

            {error && (
              <div className="bg-red-950/40 border border-red-500/20 text-red-300 text-xs py-2.5 px-3 rounded-lg mb-4 flex items-center gap-2">
                <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                <span className="font-semibold">{error}</span>
              </div>
            )}

            <div className="flex flex-col gap-3.5">
              {/* Full Name */}
              <input
                type="text"
                required
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#181F2E] border border-slate-700/80 focus:border-amber-500/80 rounded-xl px-4 py-3.5 text-sm font-medium outline-none transition placeholder-slate-500 text-white"
                id="modal-name-input"
              />

              {/* Phone Number */}
              <input
                type="tel"
                required
                placeholder="Phone Number (10 digits)"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#181F2E] border border-slate-700/80 focus:border-amber-500/80 rounded-xl px-4 py-3.5 text-sm font-medium outline-none transition placeholder-slate-500 text-white font-mono"
                id="modal-phone-input"
              />

              {/* Email Address */}
              <input
                type="email"
                required
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#181F2E] border border-slate-700/80 focus:border-amber-500/80 rounded-xl px-4 py-3.5 text-sm font-medium outline-none transition placeholder-slate-500 text-white"
                id="modal-email-input"
              />

              {/* Experience Dropdown select */}
              <div className="relative">
                <select
                  required
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full bg-[#181F2E] border border-slate-700/80 focus:border-amber-500/80 rounded-xl px-4 py-3.5 text-sm font-medium outline-none transition text-slate-300 appearance-none cursor-pointer"
                  id="modal-exp-select"
                >
                  <option value="" disabled className="text-slate-500">Select Your Trading Experience</option>
                  <option value="beginner">Complete Beginner (Zero Trades)</option>
                  <option value="intermediate">Technical Analysis (Basic)</option>
                  <option value="active">Active Intraday Stock Trader</option>
                  <option value="options">Trade Option Derivatives</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Yellow Action Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full bg-[#D48C00] hover:bg-amber-500 disabled:bg-slate-800 disabled:text-slate-600 text-black font-extrabold text-sm py-4 rounded-xl transition active:scale-[0.98] shadow-lg shadow-amber-500/5 cursor-pointer text-center"
              id="modal-submit-btn"
            >
              {loading ? 'Submitting...' : 'Register Free'}
            </button>

            {/* Privacy note */}
            <p className="text-center text-[10px] text-slate-500 mt-4 select-none">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
