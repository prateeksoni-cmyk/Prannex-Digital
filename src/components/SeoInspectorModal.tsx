import { useState } from 'react';
import { PageRoute } from '../types';
import { SEO_DATA } from '../data/seoData';
import { X, Check, Code, Eye, Sparkles, Copy } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  currentRoute: PageRoute;
}

export function SeoInspectorModal({ isOpen, onClose, currentRoute }: Props) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'schema' | 'preview'>('overview');

  if (!isOpen) return null;

  const seo = SEO_DATA[currentRoute] || SEO_DATA.home;

  const handleCopySchema = () => {
    navigator.clipboard.writeText(JSON.stringify(seo.jsonLdSchema, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200" id="seo-inspector-modal">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                Live SEO & Structured Data Inspector
              </h3>
              <p className="text-xs text-slate-400">
                Route: <span className="text-emerald-400 font-mono font-semibold">/{currentRoute}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            id="close-seo-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-950/40 px-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'overview'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Eye className="w-4 h-4" /> Meta Tags Overview
          </button>
          <button
            onClick={() => setActiveTab('schema')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'schema'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code className="w-4 h-4" /> JSON-LD Schema
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'preview'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Google & Social Preview
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-slate-300">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1">
                <div className="text-xs uppercase font-mono tracking-wider text-slate-500">Document Title</div>
                <div className="font-semibold text-white">{seo.title}</div>
                <div className="text-xs text-slate-400">{seo.title.length} characters (Optimal 50-60)</div>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1">
                <div className="text-xs uppercase font-mono tracking-wider text-slate-500">Meta Description</div>
                <div className="text-slate-200 leading-relaxed">{seo.description}</div>
                <div className="text-xs text-slate-400">{seo.description.length} characters (Optimal 140-160)</div>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 space-y-2">
                <div className="text-xs uppercase font-mono tracking-wider text-slate-500">Target Keywords ({seo.keywords.length})</div>
                <div className="flex flex-wrap gap-2">
                  {seo.keywords.map((kw, i) => (
                    <span key={i} className="px-2.5 py-1 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-xs font-mono">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1">
                  <div className="text-xs uppercase font-mono tracking-wider text-slate-500">Canonical Tag</div>
                  <div className="text-xs font-mono text-emerald-400 truncate">{seo.canonicalUrl}</div>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1">
                  <div className="text-xs uppercase font-mono tracking-wider text-slate-500">Open Graph Type</div>
                  <div className="text-xs font-mono text-indigo-400">{seo.ogType}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">Injected script: type="application/ld+json"</span>
                <button
                  onClick={handleCopySchema}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 rounded-lg transition-colors flex items-center gap-1.5 border border-slate-700"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied JSON!' : 'Copy Schema'}
                </button>
              </div>
              <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed max-h-[350px]">
                {JSON.stringify(seo.jsonLdSchema, null, 2)}
              </pre>
            </div>
          )}

          {activeTab === 'preview' && (
            <div className="space-y-6">
              {/* Google SERP Preview */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Google Search Result Snippet</div>
                <div className="space-y-1 bg-white p-4 rounded-lg text-slate-900 font-sans shadow-inner">
                  <div className="text-xs text-slate-600 truncate flex items-center gap-1">
                    https://prannexdigital.com › {currentRoute}
                  </div>
                  <div className="text-lg font-medium text-blue-800 hover:underline cursor-pointer leading-snug">
                    {seo.title}
                  </div>
                  <div className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {seo.description}
                  </div>
                </div>
              </div>

              {/* Social Card Preview */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Twitter / LinkedIn Card Preview</div>
                <div className="rounded-xl border border-slate-800 overflow-hidden bg-slate-900 max-w-md mx-auto">
                  <img
                    src={seo.ogImage}
                    alt="Social Preview"
                    className="w-full h-44 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3 bg-slate-900 border-t border-slate-800 space-y-1">
                    <div className="text-[10px] font-mono uppercase text-slate-400">PRANNEXDIGITAL.COM</div>
                    <div className="text-xs font-bold text-white line-clamp-1">{seo.title}</div>
                    <div className="text-[11px] text-slate-400 line-clamp-2">{seo.description}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            SEO Tags & Schema Active in Document &lt;head&gt;
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
}
