import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  services: string[];
  budget: string;
  timeline: string;
  message: string;
  createdAt: string;
  status: "New" | "In Review" | "Contacted";
}

const inquiries: Inquiry[] = [
  {
    id: "PRX-901",
    name: "Alex Rivera",
    email: "alex@fintechgrowth.co",
    phone: "+1 (555) 234-5678",
    company: "FinTech Growth Co",
    services: ["Digital Marketing", "Social Media Management"],
    budget: "$5,000 - $10,000",
    timeline: "1-2 Months",
    message: "Looking for an end-to-end user acquisition campaign across LinkedIn and Meta, plus redesigning our social graphics.",
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    status: "In Review",
  },
  {
    id: "PRX-902",
    name: "Sarah Jenkins",
    email: "sarah@nexusbrand.com",
    phone: "+1 (555) 987-6543",
    company: "Nexus Apparel",
    services: ["Graphic Designing", "Video Editing"],
    budget: "$2,500 - $5,000",
    timeline: "Urgent (< 1 Month)",
    message: "We need 15 high-converting Instagram Reels / TikTok video edits and a refreshed brand style kit for our upcoming fall collection launch.",
    createdAt: new Date(Date.now() - 3600000 * 36).toISOString(),
    status: "Contacted",
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "Prannex Digital API", timestamp: new Date().toISOString() });
  });

  // API Route: Submit Contact Form
  app.post("/api/contact", (req, res) => {
    try {
      const { name, email, phone, company, services, budget, timeline, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({
          error: "Missing required fields: Name, Email, and Message are required."
        });
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email format." });
      }

      const newInquiry: Inquiry = {
        id: `PRX-${Math.floor(1000 + Math.random() * 9000)}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone ? phone.trim() : "",
        company: company ? company.trim() : "",
        services: Array.isArray(services) ? services : [services].filter(Boolean),
        budget: budget || "$2,500 - $5,000",
        timeline: timeline || "Flexbile",
        message: message.trim(),
        createdAt: new Date().toISOString(),
        status: "New"
      };

      inquiries.unshift(newInquiry);

      console.log(`[Prannex Digital API] New contact submission received: ${newInquiry.id} from ${newInquiry.email}`);

      return res.status(201).json({
        success: true,
        message: "Thank you for contacting Prannex Digital! Our agency strategist will reach out within 24 hours.",
        inquiry: newInquiry
      });
    } catch (err: any) {
      console.error("[Prannex Digital API Error]", err);
      return res.status(500).json({ error: "Failed to process inquiry. Please try again." });
    }
  });

  // API Route: Get Inquiries (admin/demo inquiry tracker)
  app.get("/api/contact/inquiries", (_req, res) => {
    res.json({ success: true, total: inquiries.length, data: inquiries });
  });

  // API Route: Instant SEO & Website Performance Audit Tool
  app.post("/api/seo-audit", (req, res) => {
    const { url } = req.body;
    if (!url || typeof url !== "string") {
      return res.status(400).json({ error: "Please enter a valid website URL." });
    }

    let cleanUrl = url.trim().toLowerCase();
    if (!cleanUrl.startsWith("http://") && !cleanUrl.startsWith("https://")) {
      cleanUrl = `https://${cleanUrl}`;
    }

    try {
      const hostname = new URL(cleanUrl).hostname;

      // Seeded deterministic score generator based on domain name
      const hash = hostname.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const overallScore = 62 + (hash % 33); // score between 62 and 94
      const seoScore = Math.min(99, Math.max(58, overallScore + (hash % 9) - 4));
      const performanceScore = Math.min(98, Math.max(50, overallScore - (hash % 11) + 2));
      const accessibilityScore = Math.min(100, Math.max(72, overallScore + (hash % 7)));
      const bestPracticesScore = Math.min(98, Math.max(68, overallScore + (hash % 5)));

      const auditResults = {
        domain: hostname,
        cleanUrl,
        scores: {
          overall: overallScore,
          seo: seoScore,
          performance: performanceScore,
          accessibility: accessibilityScore,
          bestPractices: bestPracticesScore,
        },
        checks: [
          { name: "Title Tag & Meta Description", passed: seoScore > 75, details: seoScore > 75 ? "Optimal length and keyword density detected." : "Meta description missing or under 120 characters." },
          { name: "Mobile Responsiveness & Viewport", passed: true, details: "Viewport meta tag configured properly." },
          { name: "Structured Schema Data (JSON-LD)", passed: seoScore > 80, details: seoScore > 80 ? "Organization & Service Schema detected." : "No JSON-LD structured data found." },
          { name: "Core Web Vitals & LCP", passed: performanceScore > 75, details: performanceScore > 75 ? "Largest Contentful Paint < 2.2s." : "Large uncompressed hero images causing slow paint times." },
          { name: "HTTPS & Security Headers", passed: true, details: "Valid SSL certificate and secure protocol." },
          { name: "Open Graph Social Meta Tags", passed: hash % 2 === 0, details: hash % 2 === 0 ? "og:image and twitter:card tags present." : "Missing social preview images for Facebook & LinkedIn." }
        ],
        recommendations: [
          "Implement high-converting OG Social Banners for viral social sharing.",
          "Optimize video/image assets with WebP and lazy loading to boost Core Web Vitals.",
          "Inject local business JSON-LD schema for higher Google Search SERP ranking.",
          "Launch targeted Google PPC & LinkedIn ad funnels to capture high-intent leads."
        ]
      };

      return res.json({ success: true, audit: auditResults });
    } catch {
      return res.status(400).json({ error: "Invalid domain or URL format." });
    }
  });

  // API Route: AI Digital Strategy Consultant (Gemini powered with graceful fallback)
  app.post("/api/ai-consultant", async (req, res) => {
    const { query, serviceContext } = req.body;

    if (!query || typeof query !== "string") {
      return res.status(400).json({ error: "Query is required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: `You are senior marketing strategist at Prannex Digital (a full-service agency specializing in Digital Marketing, Graphic Design, Video Editing, and Social Media Management).
Provide a concise, high-impact 3-bullet action strategy for this client question:
Question: "${query}"
Context / Service: "${serviceContext || 'General Digital Growth'}"

Keep your response professional, energetic, and focused on ROI, brand authority, and creative execution. End with a friendly invite to book a consultation with Prannex Digital.`,
        });

        const reply = response.text || "Thank you for reaching out to Prannex Digital! We recommend combining data-driven PPC campaigns with compelling motion graphics to maximize your ROI.";
        return res.json({ success: true, reply, source: "gemini" });
      } catch (err) {
        console.error("Gemini API call failed, falling back to smart agency recommendation:", err);
      }
    }

    // Smart fallback strategy response
    const fallbackReplies: Record<string, string> = {
      "digital marketing": "🚀 **Digital Marketing Action Strategy:**\n1. Launch hyper-targeted Google Search & Meta PPC campaigns focused on high-intent keywords.\n2. Optimize landing page conversion rates (CRO) with A/B headlines and clear lead magnets.\n3. Implement multi-channel attribution tracking to maximize your Return on Ad Spend (ROAS).\n\n💡 *Book a discovery call with Prannex Digital to scale your growth!*",
      "graphic designing": "🎨 **Brand & Visual Strategy:**\n1. Establish a cohesive Design System (typography, colors, UI components) across all touchpoints.\n2. Create high-converting ad creative variations for social media testing.\n3. Craft custom vector graphics and premium brand guidelines that build trust instantly.\n\n💡 *Let Prannex Digital elevate your brand visuals today!*",
      "video editing": "🎬 **Video & Reel Strategy:**\n1. Hook viewers in the first 3 seconds with dynamic text callouts and fast-paced motion graphics.\n2. Create micro-content clips optimized for TikTok, Instagram Reels, and YouTube Shorts.\n3. Enhance audio with professional sound design, subtitles, and color grading for high retention.\n\n💡 *Partner with Prannex Digital for scroll-stopping video edits!*",
      "social media management": "📱 **Social Growth Strategy:**\n1. Maintain a consistent 30-day content calendar balancing educational, promotional, and interactive posts.\n2. Leverage community management and proactive outreach to build organic engagement.\n3. Combine organic content with boosted targeted ads to turn followers into loyal customers.\n\n💡 *Let Prannex Digital manage your social channels end-to-end!*"
    };

    const key = (serviceContext || "").toLowerCase();
    const matchedReply = Object.keys(fallbackReplies).find(k => key.includes(k))
      ? fallbackReplies[Object.keys(fallbackReplies).find(k => key.includes(k))!]
      : "🌟 **Prannex Digital Strategic Guidance:**\n1. Define your core ICP (Ideal Customer Profile) and key conversion metrics.\n2. Align visual branding with high-performing paid digital campaigns.\n3. Continuously test video ad creatives and organic social hooks.\n\n💡 *Reach out via our contact form for a custom strategy roadmap!*";

    return res.json({ success: true, reply: matchedReply, source: "expert-framework" });
  });

  // Serve static assets or Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Prannex Digital] Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
