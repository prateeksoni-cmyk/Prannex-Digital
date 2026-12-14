import { useEffect } from 'react';
import { PageRoute } from '../types';
import { SEO_DATA } from '../data/seoData';

interface Props {
  currentRoute: PageRoute;
}

export function SeoMetaHandler({ currentRoute }: Props) {
  useEffect(() => {
    const seo = SEO_DATA[currentRoute] || SEO_DATA.home;

    // Update document title
    document.title = seo.title;

    // Helper to update or create meta tag
    const updateMeta = (name: string, content: string, attr: 'name' | 'property' = 'name') => {
      let element = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard Meta Tags
    updateMeta('description', seo.description);
    updateMeta('keywords', seo.keywords.join(', '));
    updateMeta('author', 'Prannex Digital Agency');
    updateMeta('robots', 'index, follow');

    // Open Graph Tags
    updateMeta('og:title', seo.title, 'property');
    updateMeta('og:description', seo.description, 'property');
    updateMeta('og:type', seo.ogType, 'property');
    updateMeta('og:image', seo.ogImage, 'property');
    updateMeta('og:url', seo.canonicalUrl, 'property');
    updateMeta('og:site_name', 'Prannex Digital', 'property');

    // Twitter Card
    updateMeta('twitter:card', 'summary_large_image', 'name');
    updateMeta('twitter:title', seo.title, 'name');
    updateMeta('twitter:description', seo.description, 'name');
    updateMeta('twitter:image', seo.ogImage, 'name');

    // Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', seo.canonicalUrl);

    // Structured Data JSON-LD Script Injection
    let scriptTag = document.getElementById('prannex-json-ld') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'prannex-json-ld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.text = JSON.stringify(seo.jsonLdSchema, null, 2);

  }, [currentRoute]);

  return null;
}
