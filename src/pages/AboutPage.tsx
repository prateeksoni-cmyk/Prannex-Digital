import { PageRoute } from '../types';
import { ContactForm } from '../components/ContactForm';
import { Sparkles, Award, Users, ShieldCheck, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

interface Props {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: Props) {
  const teamMembers = [
    {
      name: 'Marcus Vance',
      role: 'Founder & Chief Growth Strategist',
      bio: 'Ex-Google Growth Lead with 10+ years scaling digital performance budgets over $50M.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Elena Rostova',
      role: 'VP of Brand & Creative Direction',
      bio: 'Award-winning art director specializing in vector design systems and luxury brand books.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Devon Wright',
      role: 'Head of Video & Motion Production',
      bio: 'Viral short-form editor credited with over 150M+ views across TikTok, Reels, and YouTube.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Aisha Patel',
      role: 'Director of Social Media Strategy',
      bio: 'B2B & B2C community architect engineering 10x organic reach and social ad funnels.',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* About Hero */}
      <section className="pt-12 pb-8 text-center space-y-4 max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> The Power Behind Prannex Digital
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          Where Creative Mastery Meets Data Precision
        </h1>
        <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
          Prannex Digital was founded on a singular conviction: modern brands shouldn't have to choose between stunning visual aesthetics and ruthless ROAS analytics.
        </p>
      </section>

      {/* Core Operational Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl space-y-3">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl w-fit">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Execution Speed & SLA</h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            In digital marketing, speed is market share. We operate with 24-48 hour turnarounds on creative requests and instant PPC optimizations.
          </p>
        </div>

        <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl space-y-3">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-2xl w-fit">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Full Commercial Ownership</h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            You own 100% of all ad accounts, vector source files, video renders, and custom Figma components we create. No hostaging assets.
          </p>
        </div>

        <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl space-y-3">
          <div className="p-3 bg-purple-500/10 text-purple-400 rounded-2xl w-fit">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Transparent Attribution</h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            No vanity metrics. We track clear pipeline revenue, customer acquisition costs, watch retention, and verified return on ad spend (ROAS).
          </p>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="text-xs font-mono uppercase text-emerald-400 font-bold">Agency Leadership</div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Meet Our Strategists & Creators
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((m, i) => (
            <div key={i} className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-4 text-center group hover:border-slate-700 transition-all">
              <img
                src={m.avatar}
                alt={m.name}
                className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-emerald-500/40 group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-bold text-white text-base">{m.name}</h3>
                <div className="text-xs font-mono text-emerald-400">{m.role}</div>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">{m.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Embedded Integrated Contact Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ContactForm onNavigate={onNavigate} />
      </section>
    </div>
  );
}
