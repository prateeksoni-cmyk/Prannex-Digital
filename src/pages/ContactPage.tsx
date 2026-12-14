import { PageRoute } from '../types';
import { ContactForm } from '../components/ContactForm';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Sparkles, MessageSquare, Calendar } from 'lucide-react';

interface Props {
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ onNavigate }: Props) {
  return (
    <div className="space-y-16 pb-20">
      {/* Header */}
      <section className="pt-12 pb-4 text-center space-y-4 max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> Direct Agency Touchpoint
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          Contact Prannex Digital
        </h1>
        <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
          Ready to accelerate your market presence? Request a custom proposal, schedule a discovery call, or submit your project details below.
        </p>
      </section>

      {/* Direct Contact Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-3">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl w-fit">
            <Phone className="w-5 h-5" />
          </div>
          <div className="text-xs font-mono uppercase text-slate-500">Phone Support</div>
          <div className="text-lg font-bold text-white">+1 (800) 555-PRX (779)</div>
          <div className="text-xs text-slate-400">Mon-Fri 8am-6pm PST</div>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-3">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-2xl w-fit">
            <Mail className="w-5 h-5" />
          </div>
          <div className="text-xs font-mono uppercase text-slate-500">Proposal Email</div>
          <div className="text-lg font-bold text-white">contact@prannexdigital.com</div>
          <div className="text-xs text-slate-400">Guaranteed &lt; 24hr response time</div>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-3">
          <div className="p-3 bg-purple-500/10 text-purple-400 rounded-2xl w-fit">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="text-xs font-mono uppercase text-slate-500">Agency Headquarters</div>
          <div className="text-lg font-bold text-white">San Francisco, CA</div>
          <div className="text-xs text-slate-400">500 Tech Plaza, Suite 800</div>
        </div>
      </section>

      {/* Main Integrated Contact Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ContactForm onNavigate={onNavigate} />
      </section>
    </div>
  );
}
