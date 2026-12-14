import { PortfolioItem } from '../types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'fintech-growth-scaling',
    title: '340% User Acquisition Surge for NeoBank App',
    client: 'FinTech Growth Co',
    category: 'digital-marketing',
    categoryLabel: 'Digital Marketing & PPC',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80',
    metrics: [
      { label: 'User Signups', value: '+340%' },
      { label: 'Avg ROAS', value: '5.2x' },
      { label: 'CPA Reduction', value: '-42%' }
    ],
    summary: 'Restructured paid search and Meta lookalike ad campaigns while optimizing landing page funnel conversions.',
    challenge: 'High customer acquisition cost ($68 CPA) and low ad conversion rate on mobile app download pages.',
    solution: 'Designed multi-tier Google PPC search keywords, A/B tested 4 custom fast-loading landing pages, and implemented server-side CAPI tracking.',
    results: [
      'Reduced CPA from $68 down to $39 per verified app signup.',
      'Generated over 45,000 new active banking app users in 90 days.',
      'Achieved a peak 5.2x ROAS across Google Search and Meta Ads.'
    ],
    testimonial: {
      quote: 'Prannex Digital completely transformed our acquisition economics. Their data-first approach paid for itself within two weeks.',
      author: 'Alex Rivera',
      role: 'Head of Growth, FinTech Co',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    tags: ['Google PPC', 'Meta Ads', 'Conversion Rate Optimization', 'GA4 Analytics']
  },
  {
    id: 'nexus-apparel-rebrand',
    title: 'Luxury Brand Identity & E-commerce Redesign',
    client: 'Nexus Apparel',
    category: 'graphic-designing',
    categoryLabel: 'Graphic & Brand Design',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
    metrics: [
      { label: 'Brand Value', value: '2.5x' },
      { label: 'Checkout Conv.', value: '+54%' },
      { label: 'Design System', value: '100% Custom' }
    ],
    summary: 'Complete brand identity reboot, vector logo system, packaging design, and Figma UI design for a premium sustainable fashion house.',
    challenge: 'Outdated visual assets failing to appeal to modern Gen-Z and millennial eco-conscious luxury shoppers.',
    solution: 'Crafted a sleek minimalist typographic brand mark, high-end packaging graphics, and an ultra-clean e-commerce UI design system.',
    results: [
      'Elevated brand perception, enabling a 35% increase in average order value (AOV).',
      'Increased mobile checkout conversion rate by 54% with modern Figma UI/UX.',
      'Won Awwwards Honorable Mention for sustainable brand design.'
    ],
    testimonial: {
      quote: 'The design system Prannex created made our brand look like an established global luxury power house overnight.',
      author: 'Sarah Jenkins',
      role: 'Creative Director, Nexus Apparel',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80'
    },
    tags: ['Brand Identity', 'Logo Design', 'Figma UI/UX', 'Packaging Assets']
  },
  {
    id: 'saas-viral-shorts-campaign',
    title: '18 Million Organic Reel Views for AI SaaS',
    client: 'FlowState AI',
    category: 'video-editing',
    categoryLabel: 'Video Editing & Motion',
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1000&q=80',
    metrics: [
      { label: 'Combined Views', value: '18.4M' },
      { label: 'Avg Retention', value: '84%' },
      { label: 'Free Trial Signups', value: '12,500+' }
    ],
    summary: 'Produced 30 high-impact short-form video edits featuring motion typography, dynamic captions, and crisp audio hooks for TikTok & Reels.',
    challenge: 'Complex technical AI features were hard to explain, resulting in low video watch times and poor organic social engagement.',
    solution: 'Paced video cuts with fast visual hooks every 2.5 seconds, kinetic screen callouts, customized sound effects, and color grading.',
    results: [
      '3 videos went viral with over 3.5M individual views each.',
      'Drove 12,500+ direct SaaS product free trial signups from organic bio links.',
      'Boosted channel subscriber count by 110,000 across TikTok & YouTube Shorts.'
    ],
    testimonial: {
      quote: 'Prannex Digital knows how to hook short-form audiences. Their video edits are hands down the highest ROI content we publish.',
      author: 'David Chen',
      role: 'Co-Founder, FlowState AI',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    tags: ['Reels / Shorts', 'Motion Graphics', 'Sound Design', 'Kinetic Captions']
  },
  {
    id: 'b2b-tech-social-domination',
    title: 'LinkedIn B2B Thought Leadership & 4.5x Leads',
    client: 'Apex CyberSecurity',
    category: 'social-media-management',
    categoryLabel: 'Social Media Management',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1000&q=80',
    metrics: [
      { label: 'Inbound DMs', value: '4.5x' },
      { label: 'Follower Growth', value: '+420%' },
      { label: 'Content Posts', value: '120+' }
    ],
    summary: 'Managed executive LinkedIn positioning, custom carousel infographics, daily organic post publishing, and B2B community outreach.',
    challenge: 'Zero social presence, lack of internal bandwidth to write tech content, and missed enterprise inbound deal opportunities.',
    solution: 'Built a 30-day content calendar, ghostwrote executive articles, created technical infographic carousels, and actively engaged security leaders.',
    results: [
      'Grew LinkedIn corporate and founder following from 1,200 to over 18,500.',
      'Generated $420,000 in direct qualified enterprise software pipeline in 6 months.',
      'Achieved average engagement rate of 6.8% (3x industry benchmark).'
    ],
    testimonial: {
      quote: 'We went from invisible to being the most talked-about cybersecurity startup on LinkedIn thanks to Prannex Digital.',
      author: 'Elena Rostova',
      role: 'CMO, Apex CyberSecurity',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
    },
    tags: ['LinkedIn B2B', 'Content Calendar', 'Infographics', 'Community Outreach']
  }
];
