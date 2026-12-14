import { ServiceDetail } from '../types';

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  'digital-marketing': {
    id: 'digital-marketing',
    title: 'Digital Marketing & Growth Engine',
    shortTitle: 'Digital Marketing',
    tagline: 'Data-driven PPC, SEO, & Conversion Marketing that scales revenue predictably.',
    iconName: 'TrendingUp',
    heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    accentColor: 'from-blue-600 to-indigo-600',
    description: 'Prannex Digital engineers high-ROI digital marketing funnels tailored for B2B tech, e-commerce, and fast-scaling brands. From precision Google Search PPC and LinkedIn B2B targeting to technical SEO and Conversion Rate Optimization (CRO), we turn every visitor into high-value customer pipeline.',
    keyFeatures: [
      {
        title: 'Precision PPC & Paid Search',
        description: 'Google Ads, Meta Ads, & LinkedIn Campaign management with automated real-time bidding strategies.',
        icon: 'Target'
      },
      {
        title: 'Technical & Organic SEO',
        description: 'Comprehensive keyword architecture, schema markup, technical audit, and content marketing.',
        icon: 'Search'
      },
      {
        title: 'Conversion Rate Optimization (CRO)',
        description: 'A/B landing page testing, UX heatmap analysis, and friction-free lead capture funnels.',
        icon: 'Zap'
      },
      {
        title: 'Multi-Touch Attribution & Analytics',
        description: 'Custom Google Analytics 4 dashboards, Looker Studio reports, and accurate ROAS tracking.',
        icon: 'BarChart2'
      }
    ],
    subServices: [
      { name: 'Google & Meta Paid Ads', desc: 'High-intent search keyword bidding, display remarketing, and lookalike audience funnels.', metrics: 'Avg. 4.8x ROAS' },
      { name: 'Technical & Content SEO', desc: 'On-page optimizations, backlink outreach, Core Web Vitals tuning, and topical authority building.', metrics: '+240% Organic Traffic' },
      { name: 'Funnel Optimization (CRO)', desc: 'Custom high-converting landing pages built for instant lead generation and checkout completion.', metrics: '+38% Conversion Rate' },
      { name: 'Marketing Automation', desc: 'Automated email sequence nurture flows, CRM sync, and lead scoring integrations.', metrics: '2.5x Pipeline Velocity' }
    ],
    processSteps: [
      { step: '01', title: 'Audit & Market Intelligence', description: 'We analyze your competitors, current search positions, target buyer personas, and keyword gaps.' },
      { step: '02', title: 'Strategy & Campaign Architecture', description: 'We build tailored conversion funnels, custom landing pages, ad copy, and multi-channel attribution tracking.' },
      { step: '03', title: 'Launch & Continuous Optimization', description: 'Daily bid adjustments, creative A/B testing, negative keyword tuning, and ROAS scaling.' },
      { step: '04', title: 'Reporting & Scaling', description: 'Transparent live analytics dashboards with weekly strategy check-ins to scale budgets profitably.' }
    ],
    packages: [
      {
        name: 'Starter Growth',
        price: '$1,950',
        billing: '/month',
        description: 'Ideal for early-stage startups and localized businesses establishing search dominance.',
        features: [
          'Manage up to $5k/mo ad spend',
          'Google Search Ads & Meta Ads',
          'Core SEO Technical Audit & Setup',
          '1 Custom High-Converting Landing Page',
          'GA4 & Looker Studio Analytics',
          'Bi-weekly Strategy Calls'
        ]
      },
      {
        name: 'Scale Pro',
        price: '$3,850',
        billing: '/month',
        popular: true,
        description: 'Engineered for scaling e-commerce & B2B brands hungry for aggressive market share.',
        features: [
          'Manage up to $25k/mo ad spend',
          'Multi-channel Ads (Google, Meta, LinkedIn)',
          'Full Technical & Content SEO Execution',
          '3 Custom A/B Tested Landing Pages',
          'Conversion Rate Optimization (CRO)',
          'Dedicated Marketing Strategist',
          'Weekly Live Analytics & Reporting'
        ]
      },
      {
        name: 'Enterprise Domination',
        price: 'Custom',
        billing: 'Tailored Scope',
        description: 'Custom multi-market acquisition strategies for high-volume enterprise brands.',
        features: [
          'Unlimited Ad Spend Management',
          'Full-Funnel Omnichannel Marketing',
          'Custom Marketing Automation & CRM',
          'Dedicated Media Buyer & SEO Team',
          'Real-time Custom Executive Dashboard',
          '24/7 Priority SLA Support'
        ]
      }
    ],
    faqs: [
      { question: 'How quickly can we expect results from Digital Marketing campaigns?', answer: 'PPC campaigns start generating qualified leads within 24–48 hours of launch. Organic SEO typically shows exponential compounding results within 60 to 90 days.' },
      { question: 'Do you manage our ad accounts directly or create new ones?', answer: 'You retain 100% ownership of your ad accounts, analytics, and pixel data. We build and manage campaigns transparently inside your business manager.' },
      { question: 'How do you measure ROAS and campaign success?', answer: 'We set up server-side conversion tracking (GA4 + CAPI) so every dollar of ad spend is directly attributed to qualified leads or customer revenue.' }
    ]
  },

  'graphic-designing': {
    id: 'graphic-designing',
    title: 'Visual Identity & Graphic Design',
    shortTitle: 'Graphic Designing',
    tagline: 'World-class branding, digital assets, and UI/UX design that build instant visual trust.',
    iconName: 'Palette',
    heroImage: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80',
    accentColor: 'from-purple-600 to-pink-600',
    description: 'First impressions define brand value. Prannex Digital crafts bespoke visual brand identities, graphic assets, pitch decks, ad creatives, design systems, and UI/UX layouts that stand out in crowded digital markets and command premium pricing.',
    keyFeatures: [
      {
        title: 'Brand Identity & Guidelines',
        description: 'Logo design, typography pairings, color theory, iconography, and comprehensive brand books.',
        icon: 'Feather'
      },
      {
        title: 'High-Converting Ad Creatives',
        description: 'Custom visual carousel banners, display banners, and social assets designed to maximize CTR.',
        icon: 'Layout'
      },
      {
        title: 'Product UI/UX & Web Design',
        description: 'Modern desktop and mobile app interfaces, design systems, and wireframes in Figma.',
        icon: 'Monitor'
      },
      {
        title: 'Marketing & Sales Collateral',
        description: 'Investor pitch decks, product catalogs, e-books, brochures, and print assets.',
        icon: 'FileText'
      }
    ],
    subServices: [
      { name: 'Brand Systems & Logo Design', desc: 'Vector logo marks, brand guidelines, color palettes, typography, and brand assets.', metrics: '100% Vector & Scalable' },
      { name: 'Social & Display Ad Graphics', desc: 'Eye-catching static & animated graphic banners for Meta, LinkedIn, Display, and Pinterest.', metrics: '+45% Higher CTR' },
      { name: 'Figma UI/UX & Design Systems', desc: 'User-centric wireframing, high-fidelity prototypes, component libraries, and responsive UI.', metrics: 'Pixel-Perfect Handoff' },
      { name: 'Investor & Sales Pitch Decks', desc: 'Data-driven presentation design crafted to captivate venture capitalists and enterprise clients.', metrics: '$10M+ Client Funds Raised' }
    ],
    processSteps: [
      { step: '01', title: 'Creative Brief & Discovery', description: 'We immerse ourselves in your brand positioning, target audience tastes, and design moodboards.' },
      { step: '02', title: 'Concept Exploration', description: 'Our senior art directors craft 3 distinct visual concepts for review and feedback.' },
      { step: '03', title: 'Refinement & Production', description: 'We polish selected concepts, build component styles, and generate all required asset variations.' },
      { step: '04', title: 'Master File Handoff', description: 'Full vector asset export (AI, SVG, PNG, Figma, PDF) with complete commercial usage rights.' }
    ],
    packages: [
      {
        name: 'Brand Essentials',
        price: '$1,250',
        billing: 'One-time',
        description: 'Everything a new business needs to establish a premium visual identity.',
        features: [
          'Primary Logo + Secondary Logo Marks',
          'Complete Brand Style Guide (PDF)',
          'Typography & Color Palette System',
          'Social Media Header & Profile Templates',
          'Vector & Source Files (AI, SVG, PNG)',
          '2 Revision Rounds'
        ]
      },
      {
        name: 'Design Suite Monthly',
        price: '$2,750',
        billing: '/month',
        popular: true,
        description: 'Dedicated graphic design team delivering unlimited monthly design requests.',
        features: [
          'Unlimited Graphic Design Requests',
          'Social Media Ad Creatives & Carousels',
          'E-books, Infographics & Sales Decks',
          'Figma UI/UX Landing Page Designs',
          'Dedicated Senior Art Director',
          'Fast 24-48 Hour Turnaround',
          'Source Files & Figma Components'
        ]
      },
      {
        name: 'Custom Product Design',
        price: 'Custom',
        billing: 'Project-based',
        description: 'Comprehensive UI/UX design systems for complex SaaS products and web apps.',
        features: [
          'Full Product UI/UX Architecture',
          'Figma Interactive Design System',
          'User Flow Mapping & Prototyping',
          'Accessibility (WCAG) Compliance',
          'Developer Handoff Specifications',
          'Design System Documentation'
        ]
      }
    ],
    faqs: [
      { question: 'Do I own the source files for all design deliverables?', answer: 'Yes, 100%. Upon final approval, you receive all editable source files (Figma, AI, PSD, SVG, EPS) with full commercial ownership.' },
      { question: 'How fast is the turnaround time for ongoing monthly graphic requests?', answer: 'Standard graphic deliverables are typically returned within 24 to 48 hours.' },
      { question: 'Can you work within our existing brand guidelines?', answer: 'Absolutely. We can strictly adhere to your existing brand book or help modernize and expand your current style guide.' }
    ]
  },

  'video-editing': {
    id: 'video-editing',
    title: 'High-Impact Video Editing & Motion',
    shortTitle: 'Video Editing',
    tagline: 'Scroll-stopping Reels, TikToks, YouTube shorts, and commercial edits engineered for engagement.',
    iconName: 'Video',
    heroImage: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
    accentColor: 'from-amber-500 to-red-600',
    description: 'In the attention economy, video is king. Prannex Digital transforms raw footage into cinematic, fast-paced, high-converting video edits. We specialize in viral short-form Reels/TikToks, corporate promo videos, YouTube video production, motion typography, and sound design.',
    keyFeatures: [
      {
        title: 'Short-Form Reel & TikTok Edits',
        description: 'Hook-driven editing with animated subtitles, kinetic typography, b-roll footage, and sound FX.',
        icon: 'Smartphone'
      },
      {
        title: 'Motion Graphics & Animation',
        description: '2D & 3D motion graphics, animated logo reveals, lower thirds, and callout graphics.',
        icon: 'Sparkles'
      },
      {
        title: 'Commercial & Brand Promos',
        description: 'Cinematic corporate video editing, product showcase videos, and Kickstarter trailers.',
        icon: 'Film'
      },
      {
        title: 'Color Grading & Audio Mastering',
        description: 'Professional LUT color matching, background noise suppression, and voiceover synchronization.',
        icon: 'Volume2'
      }
    ],
    subServices: [
      { name: 'Viral Short-Form Edits (Reels/Shorts)', desc: 'Optimized 9:16 vertical video edits with Alex Hormozi style dynamic captions, hooks, and sound effects.', metrics: 'Over 15M Combined Views' },
      { name: 'YouTube & Long-Form Video Production', desc: 'Engaging narrative pacing, custom thumbnail creation, chaptering, b-roll insertion, and audio balancing.', metrics: '+65% Average Watch Time' },
      { name: 'Motion Typography & Explainer Videos', desc: 'Custom animated graphics explaining complex SaaS features or product workflows in 60 seconds.', metrics: 'High Retention & Shares' },
      { name: 'Corporate & Event Promos', desc: 'Cinematic highlight reels, customer testimonial case study videos, and trade show presentations.', metrics: 'Enterprise Ready' }
    ],
    processSteps: [
      { step: '01', title: 'Raw Footage & Asset Upload', description: 'Upload raw video clips, audio tracks, and brand guidelines to our secure portal.' },
      { step: '02', title: 'Creative Editing & Motion Graphic Polish', description: 'Our motion editors cut key hooks, align beat drops, add motion captions, and balance audio levels.' },
      { step: '03', title: 'Draft Review & Timestamp Feedback', description: 'Review the video on Frame.io style interactive viewer and leave frame-by-frame notes.' },
      { step: '04', title: '4K Export & Multi-Format Delivery', description: 'Download pristine 4K video renders optimized for Instagram, TikTok, YouTube, and LinkedIn.' }
    ],
    packages: [
      {
        name: 'Short-Form Starter',
        price: '$1,450',
        billing: '/month',
        description: 'Essential short-form video editing for founders and content creators.',
        features: [
          '8 Short-Form Videos (Reels / TikTok / Shorts)',
          'Dynamic Captions & Kinetic Typography',
          'Engaging Sound FX & Music Licensing',
          'Licensed B-Roll Footage Insertion',
          '48-Hour Turnaround Time',
          'Up to 2 Revision Rounds'
        ]
      },
      {
        name: 'Viral Growth Content',
        price: '$2,950',
        billing: '/month',
        popular: true,
        description: 'Comprehensive video production pipeline to dominate short & long form algorithms.',
        features: [
          '20 Short-Form Videos (Reels / TikTok / Shorts)',
          '2 Long-Form YouTube / Webinar Edits (10-15 min)',
          'Custom High-CTR YouTube Thumbnails',
          'Advanced Motion Graphics & Lower Thirds',
          'Professional Color Grading & Audio Polish',
          'Dedicated Senior Video Editor',
          'Priority 24-Hour Express Delivery'
        ]
      },
      {
        name: 'Commercial Production',
        price: 'Custom',
        billing: 'Project-based',
        description: 'Custom cinematic editing for product launch commercials and brand films.',
        features: [
          'Full Commercial Video Edit Suite',
          'Custom 2D/3D Motion Animation',
          'Professional Voiceover Talent',
          'Cinema-Grade Color Science & Grading',
          'Multi-ratio Master Exports (16:9, 9:16, 1:1)',
          'Full Broadcast Commercial Rights'
        ]
      }
    ],
    faqs: [
      { question: 'What file formats do I need to send you?', answer: 'We accept MP4, MOV, ProRes, raw footage, MP3, WAV, or links to cloud drives (Google Drive, Dropbox, Frame.io).' },
      { question: 'Do you provide stock b-roll and music licenses?', answer: 'Yes! We include fully licensed high-definition stock b-roll and commercial audio tracks in all our editing packages.' },
      { question: 'How do frame-by-frame revisions work?', answer: 'We provide an interactive video review link where you can click anywhere on the video frame to leave precise time-coded comments.' }
    ]
  },

  'social-media-management': {
    id: 'social-media-management',
    title: 'Social Media Strategy & Management',
    shortTitle: 'Social Media Management',
    tagline: 'End-to-end content creation, community growth, and channel management that builds loyal brand advocates.',
    iconName: 'Share2',
    heroImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80',
    accentColor: 'from-emerald-500 to-teal-600',
    description: 'Social media is your brand’s public heartbeat. Prannex Digital handles end-to-end social media management across Instagram, LinkedIn, TikTok, X (Twitter), Facebook, and YouTube. We combine content strategy, graphic creation, video publishing, community engagement, and influencer campaigns.',
    keyFeatures: [
      {
        title: '30-Day Content Calendar & Strategy',
        description: 'Custom content pillars, copywriting, scheduling, and hashtag strategy tailored to your industry.',
        icon: 'Calendar'
      },
      {
        title: 'Proactive Community Engagement',
        description: 'Daily DM management, comment replies, community outreach, and brand sentiment monitoring.',
        icon: 'MessageSquare'
      },
      {
        title: 'Influencer & Creator Partnerships',
        description: 'Identification, outreach, contract negotiation, and campaign management with key industry creators.',
        icon: 'Users'
      },
      {
        title: 'Analytics & Organic Growth Insights',
        description: 'Monthly audience growth tracking, top-performing post breakdowns, and actionable ROI reports.',
        icon: 'PieChart'
      }
    ],
    subServices: [
      { name: 'Instagram & TikTok Management', desc: 'Daily Reel publishing, carousel posts, stories, aesthetic feed layout, and trending audio strategy.', metrics: '+320% Organic Reach' },
      { name: 'LinkedIn B2B Thought Leadership', desc: 'Executive personal branding, ghostwriting, industry infographics, and B2B connection campaigns.', metrics: 'High-Value Inbound Leads' },
      { name: 'X (Twitter) & Threads Nurture', desc: 'Engaging viral threads, daily posts, industry discussions, and community poll interactions.', metrics: 'Active Loyal Following' },
      { name: 'Social Paid Boost & Ad Funnels', desc: 'Retargeting social followers with offer ads to convert social traffic into direct revenue.', metrics: '3.8x ROI on Social' }
    ],
    processSteps: [
      { step: '01', title: 'Brand Audit & Content Pillars', description: 'We map out 4 core content pillars: Educational, Promotional, Behind-the-Scenes, and Viral Interactive.' },
      { step: '02', title: 'Monthly Content Creation & Copywriting', description: 'Our designers, editors, and copywriters draft a complete 30-day calendar for your review.' },
      { step: '03', title: 'Automated Publishing & Live Engagement', description: 'Upon your approval, we schedule posts for peak engagement times and actively reply to community comments.' },
      { step: '04', title: 'Performance Review & Iteration', description: 'Monthly performance reviews analyzing follower growth, engagement rate, top posts, and inbound leads.' }
    ],
    packages: [
      {
        name: 'Growth Launch',
        price: '$1,650',
        billing: '/month',
        description: 'Perfect for SMBs seeking a consistent, professional social presence.',
        features: [
          '2 Platforms Managed (e.g. Instagram + LinkedIn)',
          '12 Custom Posts per Month (Graphics + Captions)',
          'Monthly Content Calendar Approval',
          'Hashtag & SEO Keywords Optimization',
          'Community Engagement (3 hrs/week)',
          'Monthly Analytics Report'
        ]
      },
      {
        name: 'Omnichannel Dominance',
        price: '$3,250',
        billing: '/month',
        popular: true,
        description: 'Comprehensive social media suite for brands aiming for market authority and viral reach.',
        features: [
          '4 Platforms Managed (Instagram, TikTok, LinkedIn, X)',
          '24 Custom Posts + 8 Short Reels per Month',
          'Story Strategy (3-5 Stories/week)',
          'Proactive Daily Community Management',
          'Influencer Outreach (Up to 5 creators/mo)',
          'Social Listening & Trend Surfing',
          'Bi-weekly Strategy Call & GA4 Attribution'
        ]
      },
      {
        name: 'Enterprise Brand Authority',
        price: 'Custom',
        billing: 'Tailored Scope',
        description: 'Full social media department for global brands and high-profile executives.',
        features: [
          'All Major Social Platforms Managed',
          'Daily Custom Content (Graphics, Reels, Threads)',
          'Executive Ghostwriting & Thought Leadership',
          '24/7 DM & Community Moderation',
          'Dedicated Social Media Director & Team',
          'Custom Crisis PR Protocol & Monitoring'
        ]
      }
    ],
    faqs: [
      { question: 'Do I get to approve content before it goes live?', answer: 'Yes! You receive a visual 30-day content approval calendar 7 days prior to the start of each month. Nothing is published without your green light.' },
      { question: 'Do you respond to messages and comments on our profiles?', answer: 'Yes, we handle daily community management according to your brand voice guidelines, escalating specific sales or support inquiries directly to your team.' },
      { question: 'Which platforms yield the best ROI for B2B vs B2C?', answer: 'For B2B brands, LinkedIn and X (Twitter) generate the highest quality leads. For B2C and e-commerce, Instagram, TikTok, and YouTube Shorts drive maximum sales volume.' }
    ]
  }
};
