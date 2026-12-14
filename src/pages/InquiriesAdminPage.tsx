import { useState, useEffect } from 'react';
import { InquiryRecord, PageRoute } from '../types';
import { ShieldAlert, RefreshCw, Mail, Phone, Calendar, ArrowRight, CheckCircle2, Clock, Filter, Sparkles } from 'lucide-react';

interface Props {
  onNavigate: (route: PageRoute) => void;
}

export function InquiriesAdminPage({ onNavigate }: Props) {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryRecord | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/contact/inquiries');
      const data = await response.json();
      if (response.ok && data.success) {
        setInquiries(data.data);
      }
    } catch (err) {
      console.warn('Failed to load inquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const filteredInquiries = statusFilter === 'all'
    ? inquiries
    : inquiries.filter(inq => inq.status === statusFilter);

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold rounded-full mb-2">
            <ShieldAlert className="w-3.5 h-3.5" /> Internal Agency Admin Tracker
          </div>
          <h1 className="text-3xl font-black text-white">Client Inquiry Management</h1>
          <p className="text-slate-400 text-xs mt-1">Review contact form proposal submissions received by Prannex Digital</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchInquiries}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-semibold rounded-xl flex items-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Submissions
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5"
          >
            Submit Test Form <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-slate-500" />
        <span className="text-xs font-mono text-slate-400">Filter Status:</span>
        <div className="flex gap-2">
          {['all', 'New', 'In Review', 'Contacted'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                statusFilter === st ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-400 border border-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Inquiries Table / List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-mono uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="px-6 py-4">Ref ID</th>
                <th className="px-6 py-4">Client Name</th>
                <th className="px-6 py-4">Work Email</th>
                <th className="px-6 py-4">Services Requested</th>
                <th className="px-6 py-4">Budget Range</th>
                <th className="px-6 py-4">Submitted At</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredInquiries.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-slate-500 italic">
                    No inquiry records found matching filter.
                  </td>
                </tr>
              ) : (
                filteredInquiries.map((inq) => (
                  <tr key={inq.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-emerald-400">{inq.id}</td>
                    <td className="px-6 py-4 font-semibold text-white">
                      {inq.name}
                      {inq.company && <div className="text-[10px] text-slate-500">{inq.company}</div>}
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-300">{inq.email}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {inq.services.map((s, i) => (
                          <span key={i} className="px-2 py-0.5 bg-slate-950 text-emerald-400 font-mono text-[10px] rounded border border-slate-800">
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-amber-400">{inq.budget}</td>
                    <td className="px-6 py-4 font-mono text-slate-500">
                      {new Date(inq.createdAt).toLocaleDateString()} {new Date(inq.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-bold ${
                        inq.status === 'New'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : inq.status === 'In Review'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      }`}>
                        {inq.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedInquiry(inq)}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg text-xs"
                      >
                        Inspect Scope
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-xl w-full space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-emerald-400 font-bold">{selectedInquiry.id}</span>
                <h3 className="text-lg font-bold text-white">{selectedInquiry.name}</h3>
              </div>
              <button onClick={() => setSelectedInquiry(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div>
                <span className="text-slate-500 block font-mono">Work Email:</span>
                <span className="text-white font-semibold">{selectedInquiry.email}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-mono">Phone:</span>
                <span className="text-white font-semibold">{selectedInquiry.phone || 'N/A'}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-mono">Company / Brand:</span>
                <span className="text-white font-semibold">{selectedInquiry.company || 'N/A'}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-mono">Budget:</span>
                <span className="text-amber-400 font-semibold">{selectedInquiry.budget}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-mono">Project Message & Scope:</span>
                <p className="p-3 bg-slate-950 rounded-xl border border-slate-800 mt-1 leading-relaxed text-slate-200">
                  {selectedInquiry.message}
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedInquiry(null)}
                className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl"
              >
                Close Inspection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
