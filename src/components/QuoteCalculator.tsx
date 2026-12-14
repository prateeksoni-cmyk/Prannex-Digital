import { useState } from 'react';
import { PageRoute } from '../types';
import { Calculator, Check, ArrowRight, Sparkles, Zap, ShieldCheck } from 'lucide-react';

interface Props {
  onNavigate: (route: PageRoute) => void;
}

export function QuoteCalculator({ onNavigate }: Props) {
  // Service selections
  const [digitalMarketingTier, setDigitalMarketingTier] = useState<number>(1); // 0: None, 1: Core PPC/SEO ($1950), 2: Scale Omnichannel ($3850)
  const [graphicDesignTier, setGraphicDesignTier] = useState<number>(1); // 0: None, 1: Brand Kit ($1250), 2: Monthly Design Team ($2750)
  const [videoEditingTier, setVideoEditingTier] = useState<number>(1); // 0: None, 1: 8 Reels/Shorts ($1450), 2: 20 Reels + 2 YouTube ($2950)
  const [socialMediaTier, setSocialMediaTier] = useState<number>(1); // 0: None, 1: 2 Platforms ($1650), 2: 4 Platforms Omnichannel ($3250)

  // Options
  const [expressDelivery, setExpressDelivery] = useState(false);
  const [crmIntegration, setCrmIntegration] = useState(true);

  // Prices
  const marketingPrices = [0, 1950, 3850];
  const designPrices = [0, 1250, 2750];
  const videoPrices = [0, 1450, 2950];
  const socialPrices = [0, 1650, 3250];

  const subtotal =
    marketingPrices[digitalMarketingTier] +
    designPrices[graphicDesignTier] +
    videoPrices[videoEditingTier] +
    socialPrices[socialMediaTier] +
    (expressDelivery ? 750 : 0) +
    (crmIntegration ? 450 : 0);

  // Bundle discount if 3+ services chosen
  const activeServiceCount = [digitalMarketingTier, graphicDesignTier, videoEditingTier, socialMediaTier].filter(t => t > 0).length;
  const bundleDiscountRate = activeServiceCount >= 3 ? 0.15 : activeServiceCount === 2 ? 0.08 : 0;
  const discountAmount = Math.round(subtotal * bundleDiscountRate);
  const estimatedTotal = subtotal - discountAmount;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8" id="quote-calculator-container">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold rounded-full">
            <Calculator className="w-3.5 h-3.5" /> Instant Agency Scope & Price Estimator
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Configure Your Custom Growth Package
          </h3>
          <p className="text-slate-400 text-sm">
            Select the services you require below to calculate real-time estimated investment and bundle savings.
          </p>
        </div>

        {bundleDiscountRate > 0 && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 text-xs flex items-center gap-2 animate-bounce">
            <Sparkles className="w-4 h-4" />
            <span className="font-bold">{(bundleDiscountRate * 100)}% Multi-Service Bundle Discount Applied!</span>
          </div>
        )}
      </div>

      {/* Main Service Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Module Tiers */}
        <div className="space-y-6">
          {/* Digital Marketing Selector */}
          <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase font-bold text-blue-400">1. Digital Marketing & PPC</span>
              <span className="text-xs font-bold text-white">${marketingPrices[digitalMarketingTier]}/mo</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {['None', 'Starter ($1.9k)', 'Scale ($3.8k)'].map((label, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setDigitalMarketingTier(idx)}
                  className={`py-2 px-2 rounded-xl border text-center transition-all ${
                    digitalMarketingTier === idx
                      ? 'bg-blue-600/20 border-blue-500 text-blue-300 font-bold'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Graphic Design Selector */}
          <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase font-bold text-purple-400">2. Graphic Design & Branding</span>
              <span className="text-xs font-bold text-white">${designPrices[graphicDesignTier]}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {['None', 'Brand Kit ($1.2k)', 'Monthly Design ($2.7k)'].map((label, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setGraphicDesignTier(idx)}
                  className={`py-2 px-2 rounded-xl border text-center transition-all ${
                    graphicDesignTier === idx
                      ? 'bg-purple-600/20 border-purple-500 text-purple-300 font-bold'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Video Editing Selector */}
          <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase font-bold text-amber-400">3. Video Editing & Reels</span>
              <span className="text-xs font-bold text-white">${videoPrices[videoEditingTier]}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {['None', '8 Reels ($1.4k)', '20 Reels + YT ($2.9k)'].map((label, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setVideoEditingTier(idx)}
                  className={`py-2 px-2 rounded-xl border text-center transition-all ${
                    videoEditingTier === idx
                      ? 'bg-amber-600/20 border-amber-500 text-amber-300 font-bold'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Social Media Selector */}
          <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase font-bold text-emerald-400">4. Social Media Management</span>
              <span className="text-xs font-bold text-white">${socialPrices[socialMediaTier]}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {['None', '2 Platforms ($1.6k)', '4 Platforms ($3.2k)'].map((label, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSocialMediaTier(idx)}
                  className={`py-2 px-2 rounded-xl border text-center transition-all ${
                    socialMediaTier === idx
                      ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300 font-bold'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Addons */}
          <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
            <div className="text-xs font-mono uppercase font-bold text-slate-300">Package Addons</div>
            <div className="space-y-2 text-xs">
              <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-800 cursor-pointer bg-slate-900/50">
                <span className="text-slate-300 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" /> Express 48-Hour Priority Turnaround (+ $750)
                </span>
                <input
                  type="checkbox"
                  checked={expressDelivery}
                  onChange={(e) => setExpressDelivery(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-500 border-slate-700 bg-slate-950"
                />
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-800 cursor-pointer bg-slate-900/50">
                <span className="text-slate-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-indigo-400" /> Custom CRM & Analytics Integration (+ $450)
                </span>
                <input
                  type="checkbox"
                  checked={crmIntegration}
                  onChange={(e) => setCrmIntegration(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-500 border-slate-700 bg-slate-950"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Live Summary Breakdown & Proposal Action */}
        <div className="p-6 sm:p-8 bg-slate-950 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h4 className="text-lg font-bold text-white">Estimated Package Breakdown</h4>
              <p className="text-xs text-slate-400">Customized roadmap based on your selections</p>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span>Digital Marketing Tier:</span>
                <span className="font-mono text-white">${marketingPrices[digitalMarketingTier]}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span>Graphic Design Tier:</span>
                <span className="font-mono text-white">${designPrices[graphicDesignTier]}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span>Video Editing Tier:</span>
                <span className="font-mono text-white">${videoPrices[videoEditingTier]}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span>Social Media Tier:</span>
                <span className="font-mono text-white">${socialPrices[socialMediaTier]}</span>
              </div>
              {expressDelivery && (
                <div className="flex justify-between py-1 border-b border-slate-900 text-amber-400">
                  <span>Express Delivery Addon:</span>
                  <span className="font-mono">$750</span>
                </div>
              )}
              {crmIntegration && (
                <div className="flex justify-between py-1 border-b border-slate-900 text-indigo-400">
                  <span>CRM Integration Addon:</span>
                  <span className="font-mono">$450</span>
                </div>
              )}

              {discountAmount > 0 && (
                <div className="flex justify-between py-2 text-emerald-400 font-semibold border-b border-slate-800">
                  <span>Bundle Discount ({(bundleDiscountRate * 100)}% Off):</span>
                  <span className="font-mono">-${discountAmount}</span>
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-1 text-center">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">Estimated Monthly Total</div>
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-200 to-indigo-300">
                ${estimatedTotal.toLocaleString()}
              </div>
              <div className="text-[11px] text-slate-400">
                Est. Turnaround: <span className="text-emerald-400 font-semibold">{expressDelivery ? '48 Hours Express' : '5-7 Business Days'}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-800">
            <button
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
              id="lock-in-quote-btn"
            >
              Lock In Estimated Quote & Request Proposal <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <Check className="w-3.5 h-3.5 text-emerald-400" /> Price estimate subject to final discovery discussion. No obligation.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
