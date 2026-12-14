import { useState } from 'react';
import { PageRoute } from '../types';
import { 
  TrendingUp, 
  Palette, 
  Video, 
  Share2, 
  Calculator, 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  Phone, 
  Mail, 
  Sparkles,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

interface Props {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenSeoInspector: () => void;
}

export function Navbar({ currentRoute, onNavigate, onOpenSeoInspector }: Props) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const isServiceActive = [
    'digital-marketing',
    'graphic-designing',
    'video-editing',
    'social-media-management'
  ].includes(currentRoute);

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 transition-all duration-200">
      {/* Top Bar Announcement & Contact Quick Strip */}
      <div className="hidden sm:flex items-center justify-between px-4 lg:px-8 py-1.5 text-xs bg-slate-900 border-b border-slate-800/60 text-slate-300">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition-colors">
            <Phone className="w-3.5 h-3.5 text-emerald-400" /> +1 (800) 555-PRX
          </span>
          <span className="flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition-colors">
            <Mail className="w-3.5 h-3.5 text-emerald-400" /> contact@prannexdigital.com
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full text-emerald-400 font-medium text-[11px]">
            <Sparkles className="w-3 h-3" /> Q3 Growth Deal: Free SEO Audit Included
          </div>
          <button
            onClick={onOpenSeoInspector}
            className="text-[11px] text-slate-400 hover:text-emerald-400 underline font-mono flex items-center gap-1 transition-colors"
            title="Inspect SEO Meta & JSON-LD Schema for active page"
          >
            [SEO Meta Inspector]
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group text-left focus:outline-none"
          id="brand-logo-btn"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-indigo-600 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-all duration-300">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200 text-lg tracking-wider">
                PX
              </span>
            </div>
          </div>
          <div>
            <span className="text-xl font-black text-white tracking-tight flex items-center gap-1 group-hover:text-emerald-400 transition-colors">
              Prannex <span className="text-emerald-400 font-light">Digital</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              Growth & Creative Agency
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          <button
            onClick={() => handleNavClick('home')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentRoute === 'home'
                ? 'text-emerald-400 bg-slate-900 border border-slate-800'
                : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            Home
          </button>

          {/* Services Dropdown */}
          <div className="relative group">
            <button
              onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
              onMouseEnter={() => setServicesDropdownOpen(true)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                isServiceActive
                  ? 'text-emerald-400 bg-slate-900 border border-slate-800'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              Services <ChevronDown className="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
            </button>

            {/* Dropdown Menu */}
            <div
              onMouseLeave={() => setServicesDropdownOpen(false)}
              className={`absolute top-full left-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 space-y-1 transition-all duration-200 origin-top-left ${
                servicesDropdownOpen
                  ? 'opacity-100 scale-100 pointer-events-auto'
                  : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <div className="px-3 py-2 text-[10px] font-bold tracking-wider uppercase text-slate-400 border-b border-slate-800">
                Core Digital Services
              </div>

              <button
                onClick={() => handleNavClick('digital-marketing')}
                className={`w-full flex items-start gap-3 p-2.5 rounded-xl transition-all text-left ${
                  currentRoute === 'digital-marketing' ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-slate-800 text-slate-200'
                }`}
              >
                <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-xs text-white">Digital Marketing</div>
                  <div className="text-[11px] text-slate-400 leading-tight">PPC, Search Engine SEO & CRO Marketing</div>
                </div>
              </button>

              <button
                onClick={() => handleNavClick('graphic-designing')}
                className={`w-full flex items-start gap-3 p-2.5 rounded-xl transition-all text-left ${
                  currentRoute === 'graphic-designing' ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-slate-800 text-slate-200'
                }`}
              >
                <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
                  <Palette className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-xs text-white">Graphic Designing</div>
                  <div className="text-[11px] text-slate-400 leading-tight">Brand Identity, Figma UI & Ad Creatives</div>
                </div>
              </button>

              <button
                onClick={() => handleNavClick('video-editing')}
                className={`w-full flex items-start gap-3 p-2.5 rounded-xl transition-all text-left ${
                  currentRoute === 'video-editing' ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-slate-800 text-slate-200'
                }`}
              >
                <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-xs text-white">Video Editing</div>
                  <div className="text-[11px] text-slate-400 leading-tight">Reels, Shorts, Motion FX & YouTube Edits</div>
                </div>
              </button>

              <button
                onClick={() => handleNavClick('social-media-management')}
                className={`w-full flex items-start gap-3 p-2.5 rounded-xl transition-all text-left ${
                  currentRoute === 'social-media-management' ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-slate-800 text-slate-200'
                }`}
              >
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                  <Share2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-xs text-white">Social Media Management</div>
                  <div className="text-[11px] text-slate-400 leading-tight">Content Calendars, Growth & Management</div>
                </div>
              </button>
            </div>
          </div>

          <button
            onClick={() => handleNavClick('portfolio')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentRoute === 'portfolio'
                ? 'text-emerald-400 bg-slate-900 border border-slate-800'
                : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            Case Studies
          </button>

          <button
            onClick={() => handleNavClick('about')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentRoute === 'about'
                ? 'text-emerald-400 bg-slate-900 border border-slate-800'
                : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            About Us
          </button>

          <button
            onClick={() => handleNavClick('calculator')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
              currentRoute === 'calculator'
                ? 'text-emerald-400 bg-slate-900 border border-slate-800'
                : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <Calculator className="w-3.5 h-3.5 text-amber-400" /> Quote Tool
          </button>

          <button
            onClick={() => handleNavClick('seo-audit')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
              currentRoute === 'seo-audit'
                ? 'text-emerald-400 bg-slate-900 border border-slate-800'
                : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-teal-400" /> Free SEO Audit
          </button>
        </nav>

        {/* CTA Button Group */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => handleNavClick('inquiries')}
            className="p-2 text-slate-400 hover:text-emerald-400 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl transition-colors relative"
            title="View submitted client inquiries"
          >
            <ShieldAlert className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full"></span>
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all flex items-center gap-2 group"
            id="contact-cta-header-btn"
          >
            Contact Us
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => handleNavClick('contact')}
            className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs"
          >
            Contact
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-300 hover:text-white bg-slate-900 border border-slate-800"
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-4 pb-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-1">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full text-left px-4 py-2.5 rounded-xl font-medium text-sm ${
                currentRoute === 'home' ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              Home
            </button>

            <div className="pt-2 pb-1 px-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              Agency Services
            </div>

            <button
              onClick={() => handleNavClick('digital-marketing')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm flex items-center gap-3 ${
                currentRoute === 'digital-marketing' ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <TrendingUp className="w-4 h-4 text-blue-400" /> Digital Marketing & PPC
            </button>

            <button
              onClick={() => handleNavClick('graphic-designing')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm flex items-center gap-3 ${
                currentRoute === 'graphic-designing' ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Palette className="w-4 h-4 text-purple-400" /> Graphic Designing & Brand
            </button>

            <button
              onClick={() => handleNavClick('video-editing')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm flex items-center gap-3 ${
                currentRoute === 'video-editing' ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Video className="w-4 h-4 text-amber-400" /> Video Editing & Reels
            </button>

            <button
              onClick={() => handleNavClick('social-media-management')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm flex items-center gap-3 ${
                currentRoute === 'social-media-management' ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Share2 className="w-4 h-4 text-emerald-400" /> Social Media Management
            </button>

            <div className="pt-2 pb-1 px-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              Explore & Tools
            </div>

            <button
              onClick={() => handleNavClick('portfolio')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm ${
                currentRoute === 'portfolio' ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              Case Studies & Portfolio
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm ${
                currentRoute === 'about' ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              About Us
            </button>

            <button
              onClick={() => handleNavClick('calculator')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 ${
                currentRoute === 'calculator' ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Calculator className="w-4 h-4 text-amber-400" /> Instant Quote Calculator
            </button>

            <button
              onClick={() => handleNavClick('seo-audit')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 ${
                currentRoute === 'seo-audit' ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Search className="w-4 h-4 text-teal-400" /> Free SEO & Site Audit Tool
            </button>

            <button
              onClick={() => handleNavClick('inquiries')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white flex items-center gap-2`}
            >
              <ShieldAlert className="w-4 h-4 text-emerald-400" /> Admin Inquiry Log
            </button>
          </div>

          <div className="pt-2 border-t border-slate-800 space-y-2">
            <button
              onClick={() => {
                onOpenSeoInspector();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2 bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-mono rounded-xl"
            >
              [View Page SEO Meta & JSON-LD]
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 bg-emerald-500 text-slate-950 font-extrabold text-center rounded-xl"
            >
              Contact Us & Request Proposal
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
