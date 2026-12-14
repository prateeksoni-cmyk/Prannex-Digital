import { PageRoute } from '../types';
import { SERVICES_DATA } from '../data/servicesData';
import { PORTFOLIO_ITEMS } from '../data/portfolioData';
import { ContactForm } from '../components/ContactForm';
import { QuoteCalculator } from '../components/QuoteCalculator';
import { SeoAuditTool } from '../components/SeoAuditTool';
import { 
  TrendingUp, 
  Palette, 
  Video, 
  Share2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Star, 
  BarChart3, 
  Zap, 
  Award,
  Users,
  Play,
  MessageSquare
} from 'lucide-react';

interface Props {
  onNavigate: (route: PageRoute) => void;
  onOpenAiConsultant: (service?: string) => void;
}

export function HomePage({ onNavigate, onOpenAiConsultant }: Props) {
  const serviceIcons = {
    'digital-marketing': TrendingUp,
    'graphic-designing': Palette,
    'video-editing': Video,
    'social-media-management': Share2,
  };

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 lg:pt-20 pb-16 overflow-hidden">
        {/* Glowing Background Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold shadow-lg shadow-slate-950">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-emerald-400 font-bold">Prannex Digital</span> • Full-Service Growth & Creative Agency
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] max-w-5xl mx-auto">
            We Engineer High-ROI <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-200 to-indigo-400">
              Digital Marketing, Graphic & Video
            </span> Strategies
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-base sm:text-xl max-w-3xl mx-auto leading-relaxed">
            From precision PPC search ads and high-converting graphic brand identities to viral short-form video edits and complete social media management — Prannex Digital scales market leaders.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                const el = document.getElementById('contact-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else onNavigate('contact');
              }}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 hover:from-emerald-400 hover:to-indigo-500 text-slate-950 font-black text-base rounded-2xl shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all flex items-center justify-center gap-3 group"
              id="hero-request-proposal-btn"
            >
              Request Custom Proposal <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onOpenAiConsultant()}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-white font-bold text-base rounded-2xl transition-all flex items-center justify-center gap-2"
              id="hero-ai-consultant-btn"
            >
              <Sparkles className="w-5 h-5 text-emerald-400" /> Consult AI Strategist
            </button>
          </div>

          {/* Key Metrics Counter */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl backdrop-blur-sm space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-emerald-400">$25M+</div>
              <div className="text-xs text-slate-400 font-medium">Ad Spend Managed</div>
            </div>
            <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl backdrop-blur-sm space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-blue-400">4.8x</div>
              <div className="text-xs text-slate-400 font-medium">Average ROAS Return</div>
            </div>
            <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl backdrop-blur-sm space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-purple-400">500+</div>
              <div className="text-xs text-slate-400 font-medium">Brand Identity Systems</div>
            </div>
            <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl backdrop-blur-sm space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-amber-400">150M+</div>
              <div className="text-xs text-slate-400 font-medium">Video Edit Views</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-full">
            Our Core Capabilities
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            End-to-End Digital Growth Services
          </h2>
          <p className="text-slate-400 text-base">
            Integrated creative, analytical, and management solutions designed to dominate every customer touchpoint.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(SERVICES_DATA).map(([key, srv]) => {
            const Icon = serviceIcons[key as keyof typeof serviceIcons] || TrendingUp;
            return (
              <div
                key={key}
                className="group relative p-8 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-3xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col justify-between space-y-6 overflow-hidden"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                      Prannex Service
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {srv.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    {srv.tagline}
                  </p>

                  <div className="space-y-2 pt-2">
                    {srv.subServices.slice(0, 3).map((sub, i) => (
                      <div key={i} className="flex items-center justify-between text-xs py-1 border-b border-slate-800/60">
                        <span className="text-slate-300 flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {sub.name}
                        </span>
                        <span className="text-emerald-400 font-mono font-semibold">{sub.metrics}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-800/80">
                  <button
                    onClick={() => {
                      onNavigate(key as PageRoute);
                      window.scrollTo(0, 0);
                    }}
                    className="text-emerald-400 font-bold text-sm hover:underline flex items-center gap-2"
                  >
                    Explore Service Details <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onOpenAiConsultant(srv.title)}
                    className="p-2 text-slate-400 hover:text-white bg-slate-950 rounded-xl border border-slate-800"
                    title="Ask AI about this service"
                  >
                    <Sparkles className="w-4 h-4 text-amber-400" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Case Studies / Portfolio Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold rounded-full">
              Verified Client Outcomes
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Real Brands, Measurable Growth
            </h2>
            <p className="text-slate-400 text-base">
              A sample of high-impact digital marketing, design systems, and viral short-video campaigns delivered by Prannex Digital.
            </p>
          </div>

          <button
            onClick={() => {
              onNavigate('portfolio');
              window.scrollTo(0, 0);
            }}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-bold text-sm rounded-xl transition-all flex items-center gap-2 shrink-0"
          >
            View All Case Studies <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_ITEMS.map((item) => (
            <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden group hover:border-slate-700 transition-all">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                <div className="absolute top-4 left-4 px-3 py-1 bg-slate-950/80 backdrop-blur-md border border-slate-800 text-emerald-400 text-xs font-bold rounded-full">
                  {item.categoryLabel}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="text-xs font-mono uppercase text-slate-500">{item.client}</div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
                  {item.summary}
                </p>

                {/* Metrics pill strip */}
                <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800/80 text-center">
                  {item.metrics.map((m, i) => (
                    <div key={i} className="p-2 bg-slate-950 rounded-xl">
                      <div className="text-sm font-black text-emerald-400">{m.value}</div>
                      <div className="text-[10px] text-slate-400">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex flex-wrap gap-1">
                    {item.tags.slice(0, 2).map((t, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-950 text-slate-400 text-[10px] font-mono rounded">
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      onNavigate('portfolio');
                      window.scrollTo(0, 0);
                    }}
                    className="text-xs font-bold text-white hover:text-emerald-400 flex items-center gap-1"
                  >
                    Read Full Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instant Quote Calculator Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <QuoteCalculator onNavigate={onNavigate} />
      </section>

      {/* Free SEO Audit Tool Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SeoAuditTool />
      </section>

      {/* Integrated Contact Form Section */}
      <section id="contact-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ContactForm onNavigate={onNavigate} />
      </section>
    </div>
  );
}
