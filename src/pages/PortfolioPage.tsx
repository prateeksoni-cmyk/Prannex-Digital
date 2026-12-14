import { useState } from 'react';
import { PageRoute, PortfolioItem } from '../types';
import { PORTFOLIO_ITEMS } from '../data/portfolioData';
import { ContactForm } from '../components/ContactForm';
import { ArrowRight, Sparkles, X, CheckCircle2, TrendingUp, Palette, Video, Share2 } from 'lucide-react';

interface Props {
  onNavigate: (route: PageRoute) => void;
}

export function PortfolioPage({ onNavigate }: Props) {
  const [filter, setFilter] = useState<string>('all');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<PortfolioItem | null>(null);

  const filteredItems = filter === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  return (
    <div className="space-y-20 pb-20">
      {/* Portfolio Header */}
      <section className="pt-12 pb-8 text-center space-y-4 max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> Proven Growth Track Record
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          Client Case Studies & Portfolio
        </h1>
        <p className="text-slate-400 text-base max-w-2xl mx-auto">
          Explore how Prannex Digital crafts conversion-driven PPC campaigns, luxury design systems, viral video edits, and social media channels.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filter === 'all' ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            All Work ({PORTFOLIO_ITEMS.length})
          </button>
          <button
            onClick={() => setFilter('digital-marketing')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              filter === 'digital-marketing' ? 'bg-blue-500 text-slate-950 font-black' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" /> Digital Marketing
          </button>
          <button
            onClick={() => setFilter('graphic-designing')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              filter === 'graphic-designing' ? 'bg-purple-500 text-slate-950 font-black' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Palette className="w-3.5 h-3.5" /> Graphic Design
          </button>
          <button
            onClick={() => setFilter('video-editing')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              filter === 'video-editing' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Video className="w-3.5 h-3.5" /> Video Editing
          </button>
          <button
            onClick={() => setFilter('social-media-management')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              filter === 'social-media-management' ? 'bg-emerald-500 text-slate-950 font-black' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" /> Social Media
          </button>
        </div>
      </section>

      {/* Grid Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedCaseStudy(item)}
              className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden group hover:border-slate-700 transition-all cursor-pointer hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
                <div className="absolute top-4 left-4 px-3 py-1 bg-slate-950/80 backdrop-blur-md border border-slate-800 text-emerald-400 text-xs font-bold rounded-full">
                  {item.categoryLabel}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="text-xs font-mono uppercase text-slate-500">{item.client}</div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                  {item.summary}
                </p>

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
                    {item.tags.map((t, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-950 text-slate-400 text-[10px] font-mono rounded">
                        {t}
                      </span>
                    ))}
                  </div>

                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                    View Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study Detail Modal */}
      {selectedCaseStudy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200" id="case-study-modal">
          <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
              <div>
                <span className="text-xs font-mono uppercase text-emerald-400 font-bold">{selectedCaseStudy.client}</span>
                <h3 className="text-lg font-bold text-white">{selectedCaseStudy.title}</h3>
              </div>
              <button
                onClick={() => setSelectedCaseStudy(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-300">
              <img
                src={selectedCaseStudy.image}
                alt={selectedCaseStudy.title}
                className="w-full h-60 object-cover rounded-2xl border border-slate-800"
                referrerPolicy="no-referrer"
              />

              <div className="grid grid-cols-3 gap-3 text-center">
                {selectedCaseStudy.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <div className="text-xl font-black text-emerald-400">{m.value}</div>
                    <div className="text-[10px] text-slate-400 uppercase font-mono">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-white text-sm uppercase font-mono text-emerald-400">The Challenge</h4>
                <p className="leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">{selectedCaseStudy.challenge}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-white text-sm uppercase font-mono text-indigo-400">Prannex Solution</h4>
                <p className="leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">{selectedCaseStudy.solution}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-white text-sm uppercase font-mono text-emerald-400">Key Results Achieved</h4>
                <ul className="space-y-1.5 list-disc list-inside bg-slate-950 p-4 rounded-xl border border-slate-800">
                  {selectedCaseStudy.results.map((res, i) => (
                    <li key={i}>{res}</li>
                  ))}
                </ul>
              </div>

              {selectedCaseStudy.testimonial && (
                <div className="p-5 bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <p className="italic text-slate-200 text-sm">"{selectedCaseStudy.testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedCaseStudy.testimonial.avatar}
                      alt={selectedCaseStudy.testimonial.author}
                      className="w-8 h-8 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="font-bold text-white text-xs">{selectedCaseStudy.testimonial.author}</div>
                      <div className="text-[10px] text-slate-400">{selectedCaseStudy.testimonial.role}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => {
                  setSelectedCaseStudy(null);
                  onNavigate('contact');
                }}
                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl"
              >
                Request Similar Campaign Scope
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Embedded Integrated Contact Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ContactForm onNavigate={onNavigate} />
      </section>
    </div>
  );
}
