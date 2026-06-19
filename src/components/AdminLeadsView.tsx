import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { Lead } from '../types';
import { 
  Shield, 
  Search, 
  Trash2, 
  Download, 
  RefreshCw, 
  MessageSquare, 
  Calendar, 
  User, 
  Mail, 
  Phone, 
  Filter, 
  CheckCircle, 
  AlertCircle,
  Home,
  Check,
  Lock,
  ArrowUpDown
} from 'lucide-react';

export default function AdminLeadsView() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [experienceFilter, setExperienceFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [passcode, setPasscode] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  // Hardcoded simple developer padlock
  const CORRECT_PASSCODE = 'admin123';

  // Handle simple cookie/session-like persistence for convenience
  useEffect(() => {
    const isAuthed = localStorage.getItem('stockchamp_admin_authed');
    if (isAuthed === 'true') {
      setAuthenticated(true);
    }
  }, []);

  // Fetch leads dynamically in real time
  useEffect(() => {
    if (!authenticated) return;

    setLoading(true);
    const leadsCollection = collection(db, 'leads');
    const q = query(leadsCollection, orderBy('createdAt', sortOrder));

    // Listen for real-time Firestore changes
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const leadsList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Lead[];
      
      setLeads(leadsList);
      setLoading(false);
    }, (error) => {
      console.error('Error listening to leads:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [authenticated, sortOrder]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === CORRECT_PASSCODE) {
      setAuthenticated(true);
      setAuthError('');
      localStorage.setItem('stockchamp_admin_authed', 'true');
    } else {
      setAuthError('Incorrect passcode. Please try again.');
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    localStorage.removeItem('stockchamp_admin_authed');
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    try {
      await deleteDoc(doc(db, 'leads', leadId));
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete lead from Firestore.');
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedLeads.length === 0) return;
    if (!window.confirm(`Are you sure you want to delete the ${selectedLeads.length} selected leads?`)) return;

    try {
      for (const id of selectedLeads) {
        await deleteDoc(doc(db, 'leads', id));
      }
      setSelectedLeads([]);
    } catch (err) {
      console.error('Bulk delete error:', err);
      alert('Error during bulk deletion.');
    }
  };

  const handleUpdateStatus = async (leadId: string, newStatus: Lead['status']) => {
    try {
      await updateDoc(doc(db, 'leads', leadId), { status: newStatus });
    } catch (err) {
      console.error('Update status error:', err);
    }
  };

  // CSV Exporter
  const exportToCSV = () => {
    if (leads.length === 0) return;
    const headers = ['Name', 'Email', 'Phone', 'Experience', 'Preferred Slot', 'Status', 'Date Registered', 'Notes'];
    const rows = leads.map(l => [
      l.name,
      l.email,
      l.phone,
      l.experience,
      l.preferredSlot,
      l.status,
      l.createdAt,
      l.notes || ''
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${val.replace(/"/g, '""')}"`).join(","))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `AlgoTrader_Leads_Report_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered lists
  const filteredLeads = leads.filter(lead => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = 
      lead.name.toLowerCase().includes(term) ||
      lead.email.toLowerCase().includes(term) ||
      lead.phone.toLowerCase().includes(term);

    const matchesExp = experienceFilter === 'all' || lead.experience === experienceFilter;
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;

    return matchesSearch && matchesExp && matchesStatus;
  });

  const toggleSelectLead = (id: string) => {
    setSelectedLeads(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedLeads.length === filteredLeads.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(filteredLeads.map(l => l.id || ''));
    }
  };

  // Format timestamp helper
  const formatDate = (isoStr: string) => {
    try {
      const date = new Date(isoStr);
      if (isNaN(date.getTime())) return isoStr;
      return date.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return isoStr;
    }
  };

  // Get localized tags matching general UI theme
  const getExpBadge = (exp: string) => {
    switch (exp) {
      case 'beginner':
        return <span className="px-2 py-1 text-[10px] sm:text-xs font-bold rounded-md bg-sky-500/10 text-sky-400 border border-sky-500/20">Beginner</span>;
      case 'intermediate':
        return <span className="px-2 py-1 text-[10px] sm:text-xs font-bold rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/20">Intermediate</span>;
      case 'active':
        return <span className="px-2 py-1 text-[10px] sm:text-xs font-bold rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Intraday</span>;
      case 'options':
        return <span className="px-2 py-1 text-[10px] sm:text-xs font-bold rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">Options</span>;
      default:
        return <span className="px-2 py-1 text-[10px] sm:text-xs font-bold rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20">{exp}</span>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return <span className="px-2 py-1 text-[10px] sm:text-xs font-bold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">New Lead</span>;
      case 'contacted':
        return <span className="px-2 py-1 text-[10px] sm:text-xs font-bold rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">Contacted</span>;
      case 'joined':
        return <span className="px-2 py-1 text-[10px] sm:text-xs font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Joined Masterclass</span>;
      case 'no-response':
        return <span className="px-2 py-1 text-[10px] sm:text-xs font-bold rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">No Response</span>;
      default:
        return <span className="px-2 py-1 text-[10px] sm:text-xs font-bold rounded-full bg-slate-500/10 text-slate-400">{status}</span>;
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#070B14] flex flex-col items-center justify-center p-4 text-white" id="admin-auth-screen">
        <div className="w-full max-w-md bg-[#0F1626] border border-slate-800/80 p-8 rounded-3xl shadow-2xl relative">
          
          <div className="flex items-center gap-3 justify-center mb-6">
            <div className="bg-amber-500 rounded-xl p-3 text-black">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">Algo Admin Panel</h2>
              <p className="text-xs text-amber-500 uppercase tracking-widest font-bold">Secure Access Gate</p>
            </div>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Enter Master Passcode
              </label>
              <div className="relative">
                <input
                type="password"
                required
                placeholder="••••••••"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full bg-[#172033] border border-slate-700/80 focus:border-amber-500/80 rounded-xl py-3.5 px-4 text-sm font-medium outline-none transition text-white pr-10 placeholder-slate-600"
                autoFocus
                id="admin-passcode-field"
                />
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Lock className="w-4 h-4" />
                </div>
              </div>
              
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800/80 mt-3">
                <p className="text-[11px] text-slate-400 text-center leading-relaxed">
                  🔐 Default Passcode: <span className="font-mono text-amber-400 font-bold">admin123</span>
                </p>
              </div>

              {authError && (
                <p className="text-red-400 text-xs mt-2.5 flex items-center gap-1.5 font-semibold bg-red-950/20 py-2 px-3 rounded-lg border border-red-900/30">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-black font-black text-sm py-4 rounded-xl transition-all cursor-pointer shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2"
              id="admin-auth-submit"
            >
              <span>Verify and Login</span>
              <Check className="w-4 h-4 text-black stroke-[3]" />
            </button>
          </form>

          <div className="text-center mt-6">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition font-medium"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Back to Masterclass</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-200 p-4 md:p-8 font-sans" id="admin-main-panel">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Ribbon */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0F1626] border border-slate-850 p-6 rounded-3xl shadow-xl">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 p-2.5 rounded-xl text-black">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-black text-white">Leads Warehouse</h1>
                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono uppercase">
                  {leads.length} total
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">Secure Firestore cloud database record synchronized</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={exportToCSV}
              disabled={leads.length === 0}
              className="bg-slate-800 hover:bg-slate-700 disabled:opacity-45 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer border border-slate-700 hover:border-slate-600"
              title="Export leads to Excel-ready CSV format"
              id="export-csv-btn"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={() => {
                setLoading(true);
                // Simple state force-refresh trigger
                setLeads([...leads]);
                setTimeout(() => setLoading(false), 500);
              }}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs p-2.5 rounded-xl transition border border-slate-700 cursor-pointer"
              title="Refresh database feed"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-amber-400' : ''}`} />
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 font-bold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer"
              id="logout-btn"
            >
              Exit Panel
            </button>
            <a
              href="/"
              className="bg-amber-500 hover:bg-amber-400 text-black font-black text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>View Landing Page</span>
            </a>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#0F1626] border border-slate-850 p-5 rounded-3xl shadow-md grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Search Box */}
          <div className="relative md:col-span-2">
            <input
              type="text"
              placeholder="Search leads by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#172033] border border-slate-700/60 focus:border-amber-500 rounded-xl py-3 px-10 text-sm outline-none transition placeholder-slate-500 text-white"
              id="search-leads-input"
            />
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
              <Search className="w-4 h-4" />
            </div>
          </div>

          {/* Exp level filter dropdown */}
          <div className="relative">
            <select
              value={experienceFilter}
              onChange={(e) => setExperienceFilter(e.target.value)}
              className="w-full bg-[#172033] border border-slate-700/60 focus:border-amber-500 rounded-xl py-3 px-4 text-sm outline-none text-slate-350 cursor-pointer appearance-none"
            >
              <option value="all">🌐 All Experiences</option>
              <option value="beginner">Sky: Beginner</option>
              <option value="intermediate">Purple: Basic Tech</option>
              <option value="active">Green: Active Trades</option>
              <option value="options">Amber: Option Derivatives</option>
            </select>
          </div>

          {/* Status filter dropdown */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-[#172033] border border-slate-700/60 focus:border-amber-500 rounded-xl py-3 px-4 text-sm outline-none text-slate-350 cursor-pointer appearance-none"
            >
              <option value="all">⚡ All Statuses</option>
              <option value="new">🆕 New Leads</option>
              <option value="contacted">📞 Contacted</option>
              <option value="joined">✅ Joined Masterclass</option>
              <option value="no-response">❌ No Response</option>
            </select>
          </div>
        </div>

        {/* Bulk Action Panel */}
        {selectedLeads.length > 0 && (
          <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl flex items-center justify-between animate-fade-in">
            <span className="text-xs sm:text-sm font-semibold text-amber-400">
              ⚡ <strong>{selectedLeads.length}</strong> selected leads from pipeline.
            </span>
            <button
              onClick={handleDeleteSelected}
              className="bg-red-500 hover:bg-red-600 text-white font-bold text-xs py-2 px-4 rounded-xl transition flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Selected Entries</span>
            </button>
          </div>
        )}

        {/* Dynamic Display Area */}
        {loading ? (
          <div className="bg-[#0F1626] border border-slate-850 rounded-3xl p-16 text-center text-slate-400 space-y-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500 mx-auto" />
            <p className="font-semibold text-xs tracking-wider uppercase text-slate-500">Querying live warehouse...</p>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="bg-[#0F1626] border border-slate-850 rounded-3xl p-16 text-center text-slate-400">
            <div className="bg-slate-800/40 p-4 rounded-full w-fit mx-auto text-slate-600 mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white">No Matching Leads Found</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
              We couldn't locate records aligning with current filters or term searches on your live Firebase.
            </p>
          </div>
        ) : (
          <div className="bg-[#0F1626] border border-slate-850 rounded-3xl overflow-hidden shadow-xl">
            {/* Desktop View Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs text-slate-350">
                <thead>
                  <tr className="border-b border-slate-850 bg-[#161F32]">
                    <th className="py-4 px-4 w-12 text-center text-slate-400 font-bold uppercase tracking-wider">
                      <input
                        type="checkbox"
                        checked={selectedLeads.length === filteredLeads.length && filteredLeads.length > 0}
                        onChange={toggleSelectAll}
                        className="rounded accent-amber-500 cursor-pointer"
                        id="select-all-checkbox"
                      />
                    </th>
                    <th className="py-4 px-4 font-extrabold text-slate-300 uppercase tracking-wider cursor-pointer select-none" onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}>
                      <div className="flex items-center gap-1">
                        <span>Submitted Time</span>
                        <ArrowUpDown className="w-3.5 h-3.5 text-amber-500" />
                      </div>
                    </th>
                    <th className="py-4 px-4 font-extrabold text-slate-300 uppercase tracking-wider">Contact Info</th>
                    <th className="py-4 px-4 font-extrabold text-slate-300 uppercase tracking-wider">Trading Experience</th>
                    <th className="py-4 px-4 font-extrabold text-slate-300 uppercase tracking-wider">Preferred Slot</th>
                    <th className="py-4 px-4 font-extrabold text-slate-300 uppercase tracking-wider">Pipeline Status</th>
                    <th className="py-4 px-4 text-center font-extrabold text-slate-300 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  {filteredLeads.map((lead, idx) => (
                    <tr 
                      key={lead.id} 
                      className={`hover:bg-[#141C2D]/60 transition ${selectedLeads.includes(lead.id || '') ? 'bg-[#18233A]/70' : ''}`}
                    >
                      <td className="py-4 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={selectedLeads.includes(lead.id || '')}
                          onChange={() => toggleSelectLead(lead.id || '')}
                          className="rounded accent-amber-500 cursor-pointer"
                        />
                      </td>
                      <td className="py-4 px-4 font-mono font-medium text-slate-400 leading-relaxed whitespace-nowrap">
                        {formatDate(lead.createdAt)}
                      </td>
                      <td className="py-4 px-4 leading-normal">
                        <div className="font-extrabold text-slate-100 text-sm">{lead.name}</div>
                        <div className="flex flex-col gap-0.5 mt-1 text-slate-400 font-mono text-[11px]">
                          <div className="flex items-center gap-1 hover:text-white transition">
                            <Mail className="w-3.5 h-3.5 stroke-[1.8] shrink-0" />
                            <span>{lead.email}</span>
                          </div>
                          <div className="flex items-center gap-1 hover:text-white transition mt-0.5">
                            <Phone className="w-3.5 h-3.5 stroke-[1.8] shrink-0" />
                            <span>{lead.phone}</span>
                            <a
                              href={`https://wa.me/91${lead.phone}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[9px] bg-[#128C7E]/20 text-[#25D366] hover:bg-[#128C7E]/45 border border-[#128C7E]/30 px-1.5 py-0.2 rounded font-mono ml-2 inline-flex items-center gap-0.5"
                            >
                              WhatsApp
                            </a>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        {getExpBadge(lead.experience || 'beginner')}
                      </td>
                      <td className="py-4 px-4 capitalize font-semibold tracking-wide whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 bg-slate-900 border border-slate-800 py-1 px-2 rounded-lg">
                          <Calendar className="w-3 h-3 text-amber-500" />
                          <span>{lead.preferredSlot || 'evening'}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-col gap-1.5 max-w-[140px]">
                          {getStatusBadge(lead.status || 'new')}
                          <select
                            value={lead.status || 'new'}
                            onChange={(e) => handleUpdateStatus(lead.id || '', e.target.value as Lead['status'])}
                            className="bg-[#141C2D] border border-slate-700/50 hover:border-slate-500 text-[10px] py-1 px-1.5 rounded-lg outline-none cursor-pointer mt-0.5 font-bold"
                          >
                            <option value="new">Set New</option>
                            <option value="contacted">Set Contacted</option>
                            <option value="joined">Set Joined</option>
                            <option value="no-response">Set Off</option>
                          </select>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center whitespace-nowrap">
                        <button
                          onClick={() => handleDeleteLead(lead.id || '')}
                          className="bg-red-500/10 hover:bg-red-500/25 text-red-400 hover:text-red-300 p-2 rounded-xl transition border border-red-500/20 hover:border-red-500/40 cursor-pointer"
                          title="Remove subscriber profile record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile View Cards list */}
            <div className="block lg:hidden divide-y divide-slate-850">
              {filteredLeads.map((lead) => (
                <div key={lead.id} className="p-4 bg-[#101725] hover:bg-[#141d2e] transition space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-slate-500">
                      ⏱️ {formatDate(lead.createdAt)}
                    </span>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedLeads.includes(lead.id || '')}
                        onChange={() => toggleSelectLead(lead.id || '')}
                        className="rounded accent-amber-500 scale-110"
                      />
                      <button
                        onClick={() => handleDeleteLead(lead.id || '')}
                        className="text-red-400 bg-red-950/20 p-2 rounded-lg border border-red-950/40"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-black text-white">{lead.name}</h4>
                    <div className="space-y-1 mt-1.5 text-slate-400 select-all font-mono text-[11px]">
                      <p className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5" />
                        <span>{lead.email}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5" />
                        <span>{lead.phone}</span>
                        <a
                          href={`https://wa.me/91${lead.phone}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[9px] bg-[#128C7E]/20 text-[#25D366] px-1 rounded ml-1"
                        >
                          WA
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-850">
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-bold tracking-wider mb-1">Skill</span>
                      {getExpBadge(lead.experience || 'beginner')}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-bold tracking-wider mb-1">Slot</span>
                      <span className="capitalize font-mono font-bold bg-[#141C2D] border border-slate-750 px-2 py-0.5 rounded text-amber-400">
                        {lead.preferredSlot || 'evening'}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-850 flex flex-col gap-2">
                    <span className="text-[10px] text-slate-500 block uppercase font-bold tracking-wider">Lead Status</span>
                    <div className="flex items-center justify-between gap-4">
                      {getStatusBadge(lead.status || 'new')}
                      <select
                        value={lead.status || 'new'}
                        onChange={(e) => handleUpdateStatus(lead.id || '', e.target.value as Lead['status'])}
                        className="bg-[#141C2D] border border-slate-750 text-[10px] font-bold py-1 px-1.5 rounded-lg text-slate-350"
                      >
                        <option value="new">Set New</option>
                        <option value="contacted">Set Contacted</option>
                        <option value="joined">Set Joined</option>
                        <option value="no-response">Set Off</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
