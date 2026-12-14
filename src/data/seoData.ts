import { PageRoute, SeoMetaData } from '../types';

export const SEO_DATA: Record<PageRoute, SeoMetaData> = {
  home: {
    title: 'Prannex Digital | Premium Digital Marketing, Graphic Design & Video Agency',
    description: 'Prannex Digital is a full-service digital agency delivering high-ROI Digital Marketing, Graphic Design, Video Editing, and Social Media Management for ambitious brands.',
    keywords: [
      'Prannex Digital',
      'digital marketing agency',
      'graphic designing agency',
      'video editing service',
      'social media management',
      'PPC ads agency',
      'SEO agency',
      'Reels video editing',
      'brand identity design'
    ],
    canonicalUrl: 'https://prannexdigital.com/',
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'MarketingAgency',
      'name': 'Prannex Digital',
      'url': 'https://prannexdigital.com',
      'logo': 'https://prannexdigital.com/logo.png',
      'description': 'Full-service digital growth agency offering Digital Marketing, Graphic Design, Video Editing, and Social Media Management.',
      'telephone': '+1-800-555-PRX',
      'email': 'contact@prannexdigital.com',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '500 Tech Plaza, Suite 800',
        'addressLocality': 'San Francisco',
        'addressRegion': 'CA',
        'postalCode': '94107',
        'addressCountry': 'US'
      },
      'sameAs': [
        'https://linkedin.com/company/prannex-digital',
        'https://twitter.com/prannexdigital',
        'https://instagram.com/prannexdigital'
      ],
      'hasOfferCatalog': {
        '@type': 'OfferCatalog',
        'name': 'Digital Growth Services',
        'itemListElement': [
          { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Digital Marketing & PPC' } },
          { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Graphic & UI/UX Design' } },
          { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Video Editing & Motion' } },
          { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Social Media Management' } }
        ]
      }
    }
  },

  'digital-marketing': {
    title: 'Digital Marketing & PPC Services | Scale Revenue | Prannex Digital',
    description: 'Drive high-converting leads and max ROAS with Prannex Digital’s data-driven Google PPC, Meta Ads, Technical SEO, and Conversion Rate Optimization (CRO).',
    keywords: ['digital marketing', 'Google PPC ads', 'Meta ad campaigns', 'SEO optimization', 'CRO marketing', 'ROAS scaling'],
    canonicalUrl: 'https://prannexdigital.com/digital-marketing',
    ogType: 'service',
    ogImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'serviceType': 'Digital Marketing Services',
      'provider': {
        '@type': 'MarketingAgency',
        'name': 'Prannex Digital'
      },
      'areaServed': 'Worldwide',
      'description': 'Full-funnel digital marketing campaigns including PPC, SEO, conversion rate optimization, and multi-touch analytics.'
    }
  },

  'graphic-designing': {
    title: 'Graphic Design & Brand Identity | Prannex Digital',
    description: 'Transform your brand with bespoke vector logo design, brand style guides, high-converting ad graphics, Figma UI/UX, and sales pitch decks.',
    keywords: ['graphic design', 'brand identity design', 'vector logo design', 'Figma UI UX design', 'ad creatives design'],
    canonicalUrl: 'https://prannexdigital.com/graphic-designing',
    ogType: 'service',
    ogImage: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'serviceType': 'Graphic Design & UI/UX Services',
      'provider': {
        '@type': 'MarketingAgency',
        'name': 'Prannex Digital'
      },
      'description': 'Custom graphic design, brand identity systems, social media ad creatives, and Figma UI/UX design.'
    }
  },

  'video-editing': {
    title: 'Professional Video Editing & Reels Motion | Prannex Digital',
    description: 'Viral short-form video editing for Instagram Reels, TikToks & YouTube Shorts. Animated captions, sound FX, color grading, and commercial video edits.',
    keywords: ['video editing service', 'Reels video editor', 'TikTok video editing', 'motion graphics', 'YouTube video editing'],
    canonicalUrl: 'https://prannexdigital.com/video-editing',
    ogType: 'service',
    ogImage: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'serviceType': 'Video Editing & Motion Graphics',
      'provider': {
        '@type': 'MarketingAgency',
        'name': 'Prannex Digital'
      },
      'description': 'High-retention short-form and long-form video editing, kinetic captions, motion graphics, and audio mastering.'
    }
  },

  'social-media-management': {
    title: 'Social Media Management & Strategy | Prannex Digital',
    description: 'Full-service social media management across Instagram, LinkedIn, TikTok, X, & Facebook. Monthly content calendars, community engagement, and growth.',
    keywords: ['social media management', 'content calendar creation', 'LinkedIn B2B marketing', 'Instagram growth agency', 'community management'],
    canonicalUrl: 'https://prannexdigital.com/social-media-management',
    ogType: 'service',
    ogImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'serviceType': 'Social Media Management',
      'provider': {
        '@type': 'MarketingAgency',
        'name': 'Prannex Digital'
      },
      'description': 'End-to-end social media publishing, copy creation, graphic design, story strategy, and community moderation.'
    }
  },

  portfolio: {
    title: 'Case Studies & Client Results | Prannex Digital Portfolio',
    description: 'Explore verified client case studies and high-performing digital marketing, video editing, graphic design, and social media campaigns by Prannex Digital.',
    keywords: ['agency case studies', 'digital marketing portfolio', 'graphic design portfolio', 'video editing samples', 'client results'],
    canonicalUrl: 'https://prannexdigital.com/portfolio',
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      'name': 'Prannex Digital Agency Portfolio',
      'description': 'Featured client campaigns and success metrics across digital marketing, branding, video editing, and social media.'
    }
  },

  about: {
    title: 'About Prannex Digital | Our Agency Vision & Team',
    description: 'Learn about Prannex Digital — a relentless team of digital strategists, graphic designers, video editors, and growth engineers scaling global brands.',
    keywords: ['about Prannex Digital', 'digital agency team', 'marketing growth partners', 'agency philosophy'],
    canonicalUrl: 'https://prannexdigital.com/about',
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      'name': 'About Prannex Digital',
      'description': 'Full-service digital agency company background, leadership team, and operational values.'
    }
  },

  calculator: {
    title: 'Instant Project Scope & Quote Calculator | Prannex Digital',
    description: 'Calculate custom project pricing and estimated delivery timelines for Digital Marketing, Graphic Design, Video Editing, and Social Media packages.',
    keywords: ['digital agency price calculator', 'marketing quote generator', 'video editing cost estimator'],
    canonicalUrl: 'https://prannexdigital.com/calculator',
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      'name': 'Prannex Digital Project Scope & Cost Estimator',
      'description': 'Interactive web application calculating estimated project costs and delivery timelines for digital services.'
    }
  },

  'seo-audit': {
    title: 'Free Website SEO & Performance Audit Tool | Prannex Digital',
    description: 'Analyze your website SEO, mobile responsiveness, Core Web Vitals, meta tags, and structured schema in seconds with Prannex Digital’s free audit tool.',
    keywords: ['free SEO audit tool', 'website performance analyzer', 'SEO meta checker', 'Core Web Vitals test'],
    canonicalUrl: 'https://prannexdigital.com/seo-audit',
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      'name': 'Prannex Digital Website SEO Analyzer',
      'description': 'Automated website audit tool evaluating SEO, speed, meta tags, and accessibility.'
    }
  },

  contact: {
    title: 'Contact Prannex Digital | Book a Strategic Proposal',
    description: 'Get in touch with Prannex Digital. Submit your project scope, request a custom proposal, or book a discovery call with our digital growth strategists.',
    keywords: ['contact Prannex Digital', 'hire digital agency', 'request marketing proposal', 'agency contact form'],
    canonicalUrl: 'https://prannexdigital.com/contact',
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1200&q=80',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      'name': 'Contact Prannex Digital',
      'description': 'Interactive contact page and proposal booking form for Prannex Digital services.'
    }
  },

  inquiries: {
    title: 'Inquiries Admin Tracker | Prannex Digital',
    description: 'Internal inquiry management system tracking client contact submissions and proposal requests.',
    keywords: ['prannex digital admin', 'inquiries tracker'],
    canonicalUrl: 'https://prannexdigital.com/inquiries',
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'AdminPage',
      'name': 'Inquiries Tracker'
    }
  }
};
