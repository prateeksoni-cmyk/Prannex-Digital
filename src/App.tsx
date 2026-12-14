import { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SeoMetaHandler } from './components/SeoMetaHandler';
import { SeoInspectorModal } from './components/SeoInspectorModal';
import { AiStrategyModal } from './components/AiStrategyModal';
import { HomePage } from './pages/HomePage';
import { ServicePage } from './pages/ServicePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { InquiriesAdminPage } from './pages/InquiriesAdminPage';
import { QuoteCalculator } from './components/QuoteCalculator';
import { SeoAuditTool } from './components/SeoAuditTool';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [seoInspectorOpen, setSeoInspectorOpen] = useState<boolean>(false);
  const [aiModalOpen, setAiModalOpen] = useState<boolean>(false);
  const [aiServiceContext, setAiServiceContext] = useState<string | undefined>(undefined);

  // Sync route with URL hash for clean SPA bookmarking and SEO navigation simulation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '') as PageRoute;
      if (hash && [
        'home',
        'digital-marketing',
        'graphic-designing',
        'video-editing',
        'social-media-management',
        'portfolio',
        'about',
        'calculator',
        'seo-audit',
        'contact',
        'inquiries'
      ].includes(hash)) {
        setCurrentRoute(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (route: PageRoute) => {
    setCurrentRoute(route);
    window.location.hash = `#/${route}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAiConsultant = (service?: string) => {
    setAiServiceContext(service);
    setAiModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950 antialiased">
      {/* Dynamic SEO Head Tags, Canonical Links, and JSON-LD Schema Manager */}
      <SeoMetaHandler currentRoute={currentRoute} />

      {/* Primary Sticky Header Navigation */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenSeoInspector={() => setSeoInspectorOpen(true)}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {currentRoute === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenAiConsultant={handleOpenAiConsultant}
          />
        )}

        {currentRoute === 'digital-marketing' && (
          <ServicePage
            serviceId="digital-marketing"
            onNavigate={handleNavigate}
            onOpenAiConsultant={handleOpenAiConsultant}
          />
        )}

        {currentRoute === 'graphic-designing' && (
          <ServicePage
            serviceId="graphic-designing"
            onNavigate={handleNavigate}
            onOpenAiConsultant={handleOpenAiConsultant}
          />
        )}

        {currentRoute === 'video-editing' && (
          <ServicePage
            serviceId="video-editing"
            onNavigate={handleNavigate}
            onOpenAiConsultant={handleOpenAiConsultant}
          />
        )}

        {currentRoute === 'social-media-management' && (
          <ServicePage
            serviceId="social-media-management"
            onNavigate={handleNavigate}
            onOpenAiConsultant={handleOpenAiConsultant}
          />
        )}

        {currentRoute === 'portfolio' && (
          <PortfolioPage onNavigate={handleNavigate} />
        )}

        {currentRoute === 'about' && (
          <AboutPage onNavigate={handleNavigate} />
        )}

        {currentRoute === 'calculator' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <QuoteCalculator onNavigate={handleNavigate} />
          </div>
        )}

        {currentRoute === 'seo-audit' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <SeoAuditTool />
          </div>
        )}

        {currentRoute === 'contact' && (
          <ContactPage onNavigate={handleNavigate} />
        )}

        {currentRoute === 'inquiries' && (
          <InquiriesAdminPage onNavigate={handleNavigate} />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenSeoInspector={() => setSeoInspectorOpen(true)}
      />

      {/* SEO & JSON-LD Inspector Modal */}
      <SeoInspectorModal
        isOpen={seoInspectorOpen}
        onClose={() => setSeoInspectorOpen(false)}
        currentRoute={currentRoute}
      />

      {/* Gemini Powered AI Digital Growth Consultant Modal */}
      <AiStrategyModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        onNavigate={handleNavigate}
        serviceContext={aiServiceContext}
      />
    </div>
  );
}
