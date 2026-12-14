import { useState, FormEvent } from 'react';
import { PageRoute } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  Check, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Youtube, 
  Sparkles,
  Code
} from 'lucide-react';

interface Props {
  onNavigate: (route: PageRoute) => void;
  onOpenSeoInspector: () => void;
}

export function Footer({ onNavigate, onOpenSeoInspector }: Props) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-sm">
      {/* Upper Newsletter & Call to Action Banner */}
      <div className="border-b border-slate-800/80 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-full">
              <Sparkles className="w-3.5 h-3.5" /> Weekly Digital Strategy Insights
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Get Growth Strategies Delivered to Your Inbox
            </h3>
            <p className="text-slate-400 text-sm">
              Subscribe to the Prannex Growth Dispatch for actionable PPC blueprints, Reels editing frameworks, and social media tactics.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your business email"
              required
              className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl text-white text-sm focus:outline-none w-full"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-lg shadow-emerald-500/10"
              id="newsletter-subscribe-btn"
            >
              {subscribed ? (
                <>
                  <Check className="w-4 h-4 text-slate-950" /> Subscribed!
                </>
              ) : (
                <>
                  Subscribe <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Col 1: Agency Brand Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-indigo-600 p-0.5">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <span className="font-extrabold text-emerald-400 text-base">PX</span>
              </div>
            </div>
            <span className="text-xl font-extrabold text-white tracking-tight">
              Prannex <span className="text-emerald-400">Digital</span>
            </span>
          </div>

          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            Prannex Digital is a high-growth digital agency engineering data-backed marketing campaigns, world-class branding, scroll-stopping video edits, and end-to-end social media strategies.
          </p>

          <div className="pt-2 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <Phone className="w-4 h-4 text-emerald-400" /> +1 (800) 555-PRX (779)
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Mail className="w-4 h-4 text-emerald-400" /> contact@prannexdigital.com
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <MapPin className="w-4 h-4 text-emerald-400" /> 500 Tech Plaza, Suite 800, San Francisco, CA 94107
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3 pt-2">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-emerald-400 border border-slate-800 rounded-xl transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-emerald-400 border border-slate-800 rounded-xl transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-emerald-400 border border-slate-800 rounded-xl transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-emerald-400 border border-slate-800 rounded-xl transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Services */}
        <div className="space-y-3">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider font-mono">Agency Services</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => { onNavigate('digital-marketing'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                Digital Marketing & PPC
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('graphic-designing'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                Graphic & Brand Design
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('video-editing'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                Video Editing & Reels
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('social-media-management'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                Social Media Management
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('digital-marketing'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                Technical SEO & CRO
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('graphic-designing'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                Figma UI/UX Systems
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Navigation & Tools */}
        <div className="space-y-3">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider font-mono">Quick Navigation</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => { onNavigate('home'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                Home Overview
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('portfolio'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                Case Studies & Portfolio
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('about'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                About Our Agency
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('calculator'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                Instant Quote Calculator
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('seo-audit'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                Free SEO Audit Tool
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('contact'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition-colors">
                Integrated Contact Form
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: SEO & Compliance */}
        <div className="space-y-3">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider font-mono">SEO & Compliance</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Every page of Prannex Digital is search-engine optimized with dynamic JSON-LD structured schema, open graph protocol, and canonical architecture.
          </p>

          <button
            onClick={onOpenSeoInspector}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-emerald-400 text-xs font-mono rounded-xl transition-all flex items-center justify-center gap-2 group"
          >
            <Code className="w-3.5 h-3.5 text-emerald-400" /> Inspect JSON-LD Schema
          </button>

          <div className="pt-2 text-[11px] text-slate-500 space-y-1">
            <div>• WCAG 2.1 AA Accessible</div>
            <div>• Core Web Vitals Tuned</div>
            <div>• HTTPS SSL Encrypted</div>
          </div>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="border-t border-slate-900 bg-slate-950 py-6 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} Prannex Digital Agency. All rights reserved. Built for high performance & search dominance.
          </div>
          <div className="flex items-center gap-6 text-slate-400">
            <button onClick={() => { onNavigate('contact'); window.scrollTo(0,0); }} className="hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={() => { onNavigate('contact'); window.scrollTo(0,0); }} className="hover:text-white transition-colors">Terms of Service</button>
            <button onClick={() => { onNavigate('seo-audit'); window.scrollTo(0,0); }} className="hover:text-white transition-colors">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
