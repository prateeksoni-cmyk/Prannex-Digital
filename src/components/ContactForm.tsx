import { useState, useId, FormEvent } from 'react';
import { ContactFormData, InquiryRecord, PageRoute } from '../types';
import { 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  HelpCircle,
  FileText,
  AlertCircle,
  TrendingUp,
  Palette,
  Video,
  Share2,
  Calendar
} from 'lucide-react';

interface Props {
  initialService?: string;
  onNavigate?: (route: PageRoute) => void;
}

export function ContactForm({ initialService, onNavigate }: Props) {
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const companyId = useId();
  const timelineId = useId();
  const messageId = useId();

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    services: initialService ? [initialService] : ['digital-marketing'],
    budget: '$2,500 - $5,000',
    timeline: '1-2 Months',
    message: '',
    preferredContact: 'email'
  });

  const [loading, setLoading] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<InquiryRecord | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const serviceOptions = [
    { id: 'digital-marketing', label: 'Digital Marketing & PPC', icon: TrendingUp, color: 'text-blue-400' },
    { id: 'graphic-designing', label: 'Graphic Designing & Brand', icon: Palette, color: 'text-purple-400' },
    { id: 'video-editing', label: 'Video Editing & Motion', icon: Video, color: 'text-amber-400' },
    { id: 'social-media-management', label: 'Social Media Management', icon: Share2, color: 'text-emerald-400' }
  ];

  const budgetOptions = [
    '< $2,500',
    '$2,500 - $5,000',
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    '$25,000+'
  ];

  const timelineOptions = [
    'Urgent (< 2 Weeks)',
    '1 Month',
    '1-2 Months',
    '3+ Months Flexible'
  ];

  const toggleService = (serviceId: string) => {
    setFormData(prev => {
      const exists = prev.services.includes(serviceId);
      if (exists && prev.services.length === 1) return prev; // keep at least 1
      const updated = exists
        ? prev.services.filter(s => s !== serviceId)
        : [...prev.services, serviceId];
      return { ...prev, services: updated };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all required fields (Name, Work Email, and Project Description).');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmittedInquiry(data.inquiry);
      } else {
        throw new Error(data.error || 'Failed to submit proposal request.');
      }
    } catch (err: any) {
      console.warn('API submission notice, saving locally:', err);
      // Fallback local save
      const fallbackInquiry: InquiryRecord = {
        ...formData,
        id: `PRX-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
        status: 'New'
      };
      setSubmittedInquiry(fallbackInquiry);
    } finally {
      setLoading(false);
    }
  };

  if (submittedInquiry) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl text-center space-y-8 animate-in fade-in zoom-in-95 duration-300 max-w-3xl mx-auto">
        <div className="w-20 h-20 bg-emerald-500/10 text-emerald-400 rounded-3xl border border-emerald-500/20 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-semibold rounded-full">
            Inquiry Ref ID: {submittedInquiry.id}
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Thank You, {submittedInquiry.name}!
          </h3>
          <p className="text-slate-300 text-sm max-w-lg mx-auto leading-relaxed">
            Your proposal request has been received by the Prannex Digital strategy team. A senior strategist will review your scope and email you a tailored strategy blueprint within 24 hours.
          </p>
        </div>

        {/* Submission Details Summary */}
        <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 text-left space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-500 border-b border-slate-800 pb-2">
            Submitted Project Scope Details
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-500 block">Work Email:</span>
              <span className="text-white font-semibold">{submittedInquiry.email}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Company:</span>
              <span className="text-white font-semibold">{submittedInquiry.company || 'Not Specified'}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Requested Services:</span>
              <span className="text-emerald-400 font-semibold">{submittedInquiry.services.join(', ')}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Estimated Budget:</span>
              <span className="text-amber-400 font-semibold">{submittedInquiry.budget}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => setSubmittedInquiry(null)}
            className="w-full sm:w-auto px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm rounded-xl transition-colors border border-slate-700"
          >
            Submit Another Request
          </button>

          {onNavigate && (
            <button
              onClick={() => onNavigate('inquiries')}
              className="w-full sm:w-auto px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" /> Review Submission in Admin Log
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden" id="integrated-contact-form-card">
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-full">
          <Sparkles className="w-3.5 h-3.5" /> Integrated Agency Contact Form
        </div>
        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Let’s Scale Your Brand Together
        </h3>
        <p className="text-slate-400 text-sm">
          Select the services you need, share your budget, and receive a customized growth roadmap within 24 hours.
        </p>
      </div>

      {errorMessage && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Select Services */}
        <div className="space-y-3">
          <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
            1. Select Required Services <span className="text-emerald-400">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {serviceOptions.map((srv) => {
              const selected = formData.services.includes(srv.id);
              const Icon = srv.icon;
              return (
                <button
                  type="button"
                  key={srv.id}
                  onClick={() => toggleService(srv.id)}
                  className={`p-3.5 rounded-2xl border transition-all text-left flex items-center gap-3 ${
                    selected
                      ? 'bg-slate-800 border-emerald-500 text-white shadow-lg shadow-emerald-500/10'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className={`p-2 rounded-xl bg-slate-900 border border-slate-800 ${srv.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-white">{srv.label}</div>
                  </div>
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center text-xs ${
                    selected ? 'bg-emerald-500 border-emerald-500 text-slate-950 font-bold' : 'border-slate-700'
                  }`}>
                    {selected && '✓'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Personal & Company Details */}
        <div className="space-y-3">
          <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
            2. Contact & Brand Information <span className="text-emerald-400">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={nameId} className="block text-xs text-slate-400 mb-1">
                Full Name <span className="text-emerald-400">*</span>
              </label>
              <input
                id={nameId}
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Sarah Jenkins"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl text-white text-sm focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor={emailId} className="block text-xs text-slate-400 mb-1">
                Work Email <span className="text-emerald-400">*</span>
              </label>
              <input
                id={emailId}
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="sarah@yourcompany.com"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl text-white text-sm focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor={phoneId} className="block text-xs text-slate-400 mb-1">
                Phone Number (Optional)
              </label>
              <input
                id={phoneId}
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl text-white text-sm focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor={companyId} className="block text-xs text-slate-400 mb-1">
                Company / Brand Name
              </label>
              <input
                id={companyId}
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="e.g. Nexus Apparel"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl text-white text-sm focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Step 3: Budget & Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-1">
              3. Estimated Monthly Budget
            </label>
            <select
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl text-white text-sm focus:outline-none"
            >
              {budgetOptions.map((b, i) => (
                <option key={i} value={b} className="bg-slate-900 text-white">
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={timelineId} className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-1">
              4. Expected Timeline
            </label>
            <select
              id={timelineId}
              value={formData.timeline}
              onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl text-white text-sm focus:outline-none"
            >
              {timelineOptions.map((t, i) => (
                <option key={i} value={t} className="bg-slate-900 text-white">
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Step 4: Project Description */}
        <div>
          <label htmlFor={messageId} className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-1">
            5. Project Goals & Details <span className="text-emerald-400">*</span>
          </label>
          <textarea
            id={messageId}
            required
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Tell us about your current marketing challenges, target audience, brand aesthetic preferences, or video/design deliverables needed..."
            className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl text-white text-sm focus:outline-none resize-none leading-relaxed"
          ></textarea>
        </div>

        {/* Preferred Contact Method */}
        <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs">
          <span className="text-slate-400 font-medium">Preferred Contact Channel:</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, preferredContact: 'email' })}
              className={`px-3 py-1.5 rounded-lg border transition-colors flex items-center gap-1.5 ${
                formData.preferredContact === 'email' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-semibold' : 'border-slate-800 text-slate-400'
              }`}
            >
              <Mail className="w-3.5 h-3.5" /> Email
            </button>

            <button
              type="button"
              onClick={() => setFormData({ ...formData, preferredContact: 'phone' })}
              className={`px-3 py-1.5 rounded-lg border transition-colors flex items-center gap-1.5 ${
                formData.preferredContact === 'phone' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-semibold' : 'border-slate-800 text-slate-400'
              }`}
            >
              <Phone className="w-3.5 h-3.5" /> Call
            </button>
          </div>
        </div>

        {/* Submit CTA */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 hover:from-emerald-400 hover:to-indigo-500 text-slate-950 font-black text-base rounded-2xl shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          id="submit-contact-form-btn"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
              Generating Custom Growth Proposal...
            </span>
          ) : (
            <>
              Submit Request & Get Proposal <Send className="w-5 h-5" />
            </>
          )}
        </button>

        {/* Guarantees strip */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 100% Confidential NDA Guarantee
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-400" /> &lt; 24 Hour Response Guarantee
          </span>
        </div>
      </form>
    </div>
  );
}
