import { useState } from 'react';
import { PageRoute, ServiceDetail } from '../types';
import { SERVICES_DATA } from '../data/servicesData';
import { ContactForm } from '../components/ContactForm';
import { 
  TrendingUp, 
  Palette, 
  Video, 
  Share2, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  Target, 
  Search, 
  Zap, 
  BarChart2, 
  Feather, 
  Layout, 
  Monitor, 
  FileText, 
  Smartphone, 
  Film, 
  Volume2, 
  Calendar, 
  MessageSquare, 
  Users, 
  PieChart,
  Calculator
} from 'lucide-react';

interface Props {
  serviceId: 'digital-marketing' | 'graphic-designing' | 'video-editing' | 'social-media-management';
  onNavigate: (route: PageRoute) => void;
  onOpenAiConsultant: (service?: string) => void;
}

export function ServicePage({ serviceId, onNavigate, onOpenAiConsultant }: Props) {
  const service: ServiceDetail = SERVICES_DATA[serviceId] || SERVICES_DATA['digital-marketing'];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Interactive ROI Calculator State for Digital Marketing
  const [adSpend, setAdSpend] = useState<number>(5000);
  const [targetRoas, setTargetRoas] = useState<number>(4.5);

  const iconMap: Record<string, any> = {
    Target,
    Search,
    Zap,
    BarChart2,
    Feather,
    Layout,
    Monitor,
    FileText,
    Smartphone,
    Sparkles,
    Film,
    Volume2,
    Calendar,
    MessageSquare,
    Users,
    PieChart,
    TrendingUp,
    Palette,
    Video,
    Share2
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Service Hero Banner */}
      <section className="relative pt-12 pb-16 overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Prannex Digital Specialized Service
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {service.title}
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => {
                  const el = document.getElementById('service-contact-form');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2"
                id="service-hero-cta-btn"
              >
                Request Proposal for {service.shortTitle} <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenAiConsultant(service.title)}
                className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-bold text-sm rounded-xl transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" /> Ask AI Strategist
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-slate-800 overflow-hidden shadow-2xl relative group">
              <img
                src={service.heroImage}
                alt={service.title}
                className="w-full h-80 sm:h-[420px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-2xl flex items-center justify-between text-xs">
                <div>
                  <div className="text-slate-400 uppercase font-mono text-[10px]">Guaranteed Deliverable</div>
                  <div className="font-bold text-white">Full Commercial Ownership & SLA</div>
                </div>
                <div className="px-3 py-1 bg-emerald-500/20 text-emerald-400 font-bold rounded-lg border border-emerald-500/30">
                  Prannex Certified
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Why Brands Choose Prannex for {service.shortTitle}
          </h2>
          <p className="text-slate-400 text-sm">
            Core capabilities and competitive advantages built into every project deliverable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.keyFeatures.map((feat, idx) => {
            const Icon = iconMap[feat.icon] || TrendingUp;
            return (
              <div key={idx} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                <div className="p-2.5 bg-slate-950 border border-slate-800 text-emerald-400 rounded-xl w-fit">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-base">{feat.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{feat.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sub-Services Deep-Dive */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2">
          <div className="text-xs font-mono uppercase text-emerald-400 font-bold">Service Architecture</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Sub-Services & Specialized Deliverables
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {service.subServices.map((sub, i) => (
            <div key={i} className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-lg">{sub.name}</h3>
                  <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold rounded-full border border-emerald-500/20">
                    {sub.metrics}
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{sub.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Service Tool Widget */}
      {serviceId === 'digital-marketing' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Interactive PPC & ROAS Revenue Simulator</h3>
                <p className="text-xs text-slate-400">Estimate monthly customer revenue based on ad spend and ROAS target</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
              <div className="space-y-2">
                <label className="text-slate-300 font-bold block">Monthly Ad Budget: ${adSpend.toLocaleString()}</label>
                <input
                  type="range"
                  min="1000"
                  max="50000"
                  step="1000"
                  value={adSpend}
                  onChange={(e) => setAdSpend(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-slate-300 font-bold block">Target Return on Ad Spend (ROAS): {targetRoas}x</label>
                <input
                  type="range"
                  min="2"
                  max="10"
                  step="0.5"
                  value={targetRoas}
                  onChange={(e) => setTargetRoas(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <div className="text-[10px] uppercase font-mono text-slate-500">Estimated Gross Customer Revenue</div>
                <div className="text-3xl font-black text-emerald-400">
                  ${Math.round(adSpend * targetRoas).toLocaleString()} / mo
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase font-mono text-slate-500">Estimated Net Campaign Profit</div>
                <div className="text-2xl font-bold text-white">
                  ${Math.round(adSpend * targetRoas - adSpend - 1950).toLocaleString()} / mo
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Agency 4-Step Process Workflow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="text-xs font-mono uppercase text-slate-500 font-bold">Execution Workflow</div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            How We Execute {service.shortTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.processSteps.map((p, i) => (
            <div key={i} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3 relative">
              <div className="text-3xl font-black font-mono text-emerald-400">{p.step}</div>
              <h3 className="font-bold text-white text-base">{p.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="text-xs font-mono uppercase text-emerald-400 font-bold">Transparent Pricing</div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            {service.shortTitle} Growth Tiers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {service.packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-3xl border flex flex-col justify-between space-y-6 relative transition-all ${
                pkg.popular
                  ? 'bg-slate-900 border-emerald-500 shadow-2xl shadow-emerald-500/10 scale-105'
                  : 'bg-slate-950 border-slate-800'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-emerald-500 text-slate-950 font-black text-xs rounded-full uppercase tracking-wider">
                  Most Popular Choice
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                  <p className="text-slate-400 text-xs mt-1">{pkg.description}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">{pkg.price}</span>
                  <span className="text-slate-400 text-xs font-mono">{pkg.billing}</span>
                </div>

                <ul className="space-y-2.5 pt-4 text-xs text-slate-300 border-t border-slate-800">
                  {pkg.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  const el = document.getElementById('service-contact-form');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`w-full py-3.5 font-extrabold text-xs rounded-xl transition-all ${
                  pkg.popular
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
                    : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-800'
                }`}
              >
                Select {pkg.name} Tier
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 text-slate-400 text-xs font-semibold rounded-full">
            <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked Questions
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Got Questions About {service.shortTitle}?
          </h2>
        </div>

        <div className="space-y-3">
          {service.faqs.map((faq, i) => {
            const isOpen = openFaqIndex === i;
            return (
              <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-colors">
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                  className="w-full p-5 text-left font-bold text-white text-sm flex items-center justify-between gap-4"
                >
                  <span>{faq.question}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-emerald-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Embedded Integrated Contact Form */}
      <section id="service-contact-form" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ContactForm initialService={serviceId} onNavigate={onNavigate} />
      </section>
    </div>
  );
}
