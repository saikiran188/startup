'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Megaphone,
  Search,
  Share2,
  FileText,
  BarChart3,
  Video,
  PenTool,
  Target,
  Smartphone,
  Layers,
  ShieldCheck,
  Rocket,
  Code2,
  ShoppingBag,
  Globe,
  Cpu,
  Headphones,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Mail,
} from 'lucide-react';

/**
 * 1. Stacked Glassmorphic Platform Cards + 8-Icon Digital Services Grid
 * Inspired by modern digital marketing agency service stacks.
 */
export const ServiceStackShowcase = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const stackCards = [
    {
      name: 'Meta Ads & Social',
      desc: 'Reach your ideal audience with high-ROI Facebook & Instagram campaigns.',
      color: 'from-blue-600 to-indigo-600',
      badge: 'META',
    },
    {
      name: 'Google Ads & Search',
      desc: 'Capture high-intent buyers the exact moment they search.',
      color: 'from-orange-500 to-amber-500',
      badge: 'GOOGLE',
    },
    {
      name: 'Technical & Local SEO',
      desc: 'Rank higher and drive compounding organic traffic.',
      color: 'from-emerald-600 to-teal-600',
      badge: 'SEO',
    },
    {
      name: 'Custom Websites & Next.js',
      desc: 'Fast, responsive, conversion-engineered web experiences.',
      color: 'from-slate-800 to-slate-950',
      badge: 'WEB',
    },
    {
      name: 'E-Commerce & Shopify',
      desc: 'Build, optimize, and scale high-converting online stores.',
      color: 'from-violet-600 to-purple-600',
      badge: 'STORE',
    },
  ];

  const miniTiles = [
    { icon: <Share2 className="w-5 h-5 text-orange-600" />, label: 'Social Media' },
    { icon: <FileText className="w-5 h-5 text-indigo-600" />, label: 'Content' },
    { icon: <Video className="w-5 h-5 text-rose-600" />, label: 'Reels & Video' },
    { icon: <BarChart3 className="w-5 h-5 text-emerald-600" />, label: 'Analytics' },
    { icon: <Megaphone className="w-5 h-5 text-orange-600" />, label: 'Paid Ads' },
    { icon: <Search className="w-5 h-5 text-blue-600" />, label: 'SEO' },
    { icon: <PenTool className="w-5 h-5 text-purple-600" />, label: 'Copywriting' },
    { icon: <Target className="w-5 h-5 text-amber-600" />, label: 'Strategy' },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#fff7ed] via-white to-indigo-50/50 border border-orange-200/80 p-6 sm:p-10 shadow-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: 8-Tile Capability Hub + Trust Strip */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-orange-700 bg-orange-100/80 px-3 py-1 rounded-full border border-orange-200">
              <Sparkles className="w-3.5 h-3.5" />
              More Visibility &bull; More Traffic &bull; More Growth
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 leading-tight">
              Your Growth, <span className="text-orange-600">Our Strategy.</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              From Meta &amp; Google Ads to Next.js web builds and Shopify stores, every channel works together as one unified growth engine.
            </p>
          </div>

          {/* 8-Tile Icon Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {miniTiles.map((tile, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4, scale: 1.03 }}
                className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:border-orange-300 hover:shadow-md transition-all flex flex-col items-center text-center gap-2"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                  {tile.icon}
                </div>
                <span className="text-[11px] font-bold text-slate-800">{tile.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 text-white">
            <div className="flex items-center gap-2.5 text-xs font-semibold">
              <Rocket className="w-4 h-4 text-orange-400" />
              <span>From Ideas to Measurable Impact</span>
            </div>
            <Link
              href="/request-quote"
              className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              Get in Touch <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right: Stacked Interactive 3D Platform Cards */}
        <div className="lg:col-span-6 space-y-3">
          {stackCards.map((card, idx) => (
            <motion.div
              key={card.name}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              animate={{
                x: hoveredIdx === idx ? -8 : 0,
                scale: hoveredIdx === idx ? 1.02 : 1,
              }}
              transition={{ duration: 0.2 }}
              className={`rounded-2xl bg-gradient-to-r ${card.color} text-white p-4 sm:p-5 shadow-lg flex items-center justify-between gap-4 cursor-pointer`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center font-black text-xs tracking-wider shrink-0">
                  {card.badge}
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold">{card.name}</h4>
                  <p className="text-[11px] sm:text-xs text-white/85 leading-snug mt-0.5">
                    {card.desc}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0 opacity-80" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * 2. Custom Web Design & Responsive Mockup Showcase
 * Inspired by sleek Laptop + Mobile responsive business website cards.
 */
export const WebDesignMockupShowcase = () => {
  const pillars = [
    { icon: <Globe className="w-4 h-4 text-orange-600" />, title: 'Website Design', desc: 'Tailored to your brand' },
    { icon: <BarChart3 className="w-4 h-4 text-indigo-600" />, title: 'SEO & Growth', desc: 'Built to rank & convert' },
    { icon: <ShoppingBag className="w-4 h-4 text-emerald-600" />, title: 'E-Commerce', desc: 'High-speed checkout' },
    { icon: <Headphones className="w-4 h-4 text-amber-600" />, title: '24/7 Support', desc: 'Ongoing SLA care' },
  ];

  return (
    <div className="rounded-3xl bg-slate-950 text-white p-6 sm:p-10 shadow-2xl border border-slate-800 overflow-hidden relative">
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-orange-600/20 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-600/20 rounded-full blur-[90px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left: Copy & Feature List */}
        <div className="lg:col-span-5 space-y-5">
          <span className="text-[11px] font-bold uppercase tracking-widest text-orange-400">
            Professional Custom Web Design
          </span>
          <h3 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            Modern, Responsive Websites{' '}
            <span className="text-orange-400">Built for Growth</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Every website is custom-crafted in Next.js, React, or WordPress to look razor-sharp on desktop, tablet, and mobile devices.
          </p>

          <div className="space-y-3 pt-1">
            {[
              { title: 'Custom Design', sub: 'Tailored to your brand identity' },
              { title: 'Fully Responsive', sub: 'Seamless across mobile & desktop' },
              { title: 'Fast & Reliable', sub: 'Optimized for Core Web Vitals' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{item.title}</p>
                  <p className="text-[11px] text-slate-400">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Laptop + Mobile Mockup Composition */}
        <div className="lg:col-span-7 space-y-5">
          <div className="relative">
            {/* Laptop Frame */}
            <div className="rounded-2xl bg-slate-900 border border-slate-700 p-4 shadow-2xl">
              <div className="flex items-center gap-1.5 pb-3 border-b border-slate-800">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-[10px] font-mono text-slate-400">dg-web-studio.app</span>
              </div>
              <div className="grid grid-cols-12 gap-4 pt-4 items-center">
                <div className="col-span-7 space-y-2.5">
                  <span className="text-[10px] font-bold uppercase text-orange-400">DG Web Studio</span>
                  <h4 className="text-lg font-extrabold leading-snug">
                    Grow Your Business Online
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    High-converting websites that attract customers and drive measurable results.
                  </p>
                  <span className="inline-block px-3 py-1 rounded-lg bg-orange-600 text-[10px] font-semibold">
                    Get Started &rarr;
                  </span>
                </div>
                <div className="col-span-5 rounded-xl bg-gradient-to-br from-orange-500/20 to-indigo-500/20 border border-white/10 p-3 space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-emerald-400 font-semibold">
                    <span>React / Next.js</span>
                    <span>99/100</span>
                  </div>
                  <div className="h-14 rounded-lg bg-slate-950/80 border border-white/10 flex items-center justify-center">
                    <Code2 className="w-6 h-6 text-orange-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Mobile Card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -bottom-4 -right-3 w-36 rounded-2xl bg-white text-slate-900 p-3 shadow-2xl border border-slate-200"
            >
              <div className="w-8 h-1 rounded-full bg-slate-200 mx-auto mb-2" />
              <p className="text-[10px] font-extrabold leading-tight">Mobile-First UI</p>
              <p className="text-[9px] text-slate-500 mt-0.5">100% Responsive</p>
              <div className="mt-2 py-1 rounded-md bg-orange-600 text-white text-[9px] font-bold text-center">
                Launch Ready
              </div>
            </motion.div>
          </div>

          {/* 4 Capability Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {pillars.map((p, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center mb-2">
                  {p.icon}
                </div>
                <p className="text-xs font-bold text-white">{p.title}</p>
                <p className="text-[10px] text-slate-400">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 3. Mobile & Custom App Development Ribbon Showcase
 * Inspired by central smartphone + left/right feature callout pills.
 */
export const MobileAppRibbonShowcase = () => {
  const leftFeatures = [
    { icon: <Smartphone className="w-4 h-4 text-orange-600" />, title: 'iOS & Android App Development' },
    { icon: <PenTool className="w-4 h-4 text-indigo-600" />, title: 'Intuitive UI/UX Design' },
    { icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />, title: 'App Testing & Quality Check' },
  ];

  const rightFeatures = [
    { icon: <Layers className="w-4 h-4 text-orange-600" />, title: 'Scalable & Secure Architecture' },
    { icon: <Headphones className="w-4 h-4 text-indigo-600" />, title: 'Ongoing Support & Maintenance' },
    { icon: <Rocket className="w-4 h-4 text-emerald-600" />, title: 'On-Time Milestone Delivery' },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-b from-slate-50 to-orange-50/50 border border-slate-200 p-6 sm:p-10 shadow-sm">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-[11px] font-bold uppercase tracking-widest text-orange-700 bg-orange-100 px-3 py-1 rounded-full">
          Custom Software &amp; App Engineering
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
          Build a <span className="text-orange-600">Powerful</span> Mobile &amp; SaaS Application
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-2">
          Connects, engages, and scales your business with Python, React Native, Next.js, and AI-ready APIs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Callouts */}
        <div className="lg:col-span-4 space-y-4">
          {leftFeatures.map((feat, i) => (
            <motion.div
              key={i}
              whileHover={{ x: 6 }}
              className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0">
                {feat.icon}
              </div>
              <span className="text-xs sm:text-sm font-bold text-slate-800">{feat.title}</span>
            </motion.div>
          ))}
        </div>

        {/* Center Smartphone Mockup */}
        <div className="lg:col-span-4 flex justify-center">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-60 rounded-[36px] bg-slate-950 p-3 shadow-2xl border-4 border-slate-800 relative"
          >
            <div className="w-16 h-1.5 bg-slate-800 rounded-full mx-auto mb-3" />
            <div className="rounded-[26px] bg-gradient-to-b from-orange-600 via-orange-500 to-indigo-700 p-5 text-white text-center space-y-4 min-h-[280px] flex flex-col justify-between">
              <div className="inline-block mx-auto px-3 py-1 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider">
                Custom App Dev
              </div>
              <div className="space-y-2">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md mx-auto flex items-center justify-center">
                  <Code2 className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-lg font-extrabold leading-tight">
                  App &amp; SaaS Development
                </h4>
                <p className="text-[11px] text-white/85">For Your Business</p>
              </div>
              <Link
                href="/request-quote"
                className="py-2 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-md block hover:bg-orange-50 transition-colors"
              >
                Start App Build &rarr;
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right Callouts */}
        <div className="lg:col-span-4 space-y-4">
          {rightFeatures.map((feat, i) => (
            <motion.div
              key={i}
              whileHover={{ x: -6 }}
              className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center shrink-0">
                {feat.icon}
              </div>
              <span className="text-xs sm:text-sm font-bold text-slate-800">{feat.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * 4. Interactive Digital Marketing & AI Growth Orbit Hub
 * Inspired by circular glowing digital marketing ecosystem & AI automation hub.
 */
export const DigitalMarketingOrbitShowcase = () => {
  const [selectedNode, setSelectedNode] = useState(0);

  const nodes = [
    {
      icon: <Megaphone className="w-5 h-5" />,
      title: 'Performance Ads',
      detail: 'Targeted Google Search, YouTube, and Meta Ads engineered for lower CPA and qualified leads.',
    },
    {
      icon: <Search className="w-5 h-5" />,
      title: 'Technical & Local SEO',
      detail: 'Schema markup, Core Web Vitals optimization, and local ranking authority that drives organic traffic.',
    },
    {
      icon: <Share2 className="w-5 h-5" />,
      title: 'Social Media & Reels',
      detail: 'Scroll-stopping short-form reels, brand storytelling, and consistent multi-channel community growth.',
    },
    {
      icon: <Cpu className="w-5 h-5" />,
      title: 'AI & Automation',
      detail: 'Automated lead capture, CRM/Google Sheet syncing, WhatsApp routing, and AI-assisted workflows.',
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Content & Email Funnels',
      detail: 'Conversion copywriting, landing pages, and automated email nurturing sequences.',
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: 'Analytics & ROI',
      detail: 'Full-funnel attribution tracking with Google Analytics, Meta Pixel, and transparent weekly reporting.',
    },
  ];

  return (
    <div className="rounded-3xl bg-slate-950 text-white p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Interactive Hub Nodes */}
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Digital Growth Ecosystem
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
            Smart Strategies. <span className="text-orange-400">Real Results.</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            {nodes.map((node, idx) => {
              const active = selectedNode === idx;
              return (
                <button
                  key={node.title}
                  onClick={() => setSelectedNode(idx)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    active
                      ? 'bg-orange-600 border-orange-400 text-white shadow-lg shadow-orange-600/30'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 ${active ? 'bg-white/20' : 'bg-orange-500/15 text-orange-400'}`}>
                    {node.icon}
                  </div>
                  <p className="text-xs font-bold leading-snug">{node.title}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Node Inspector Card */}
        <div className="lg:col-span-5">
          <motion.div
            key={selectedNode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-orange-500/30 p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-orange-600 text-white flex items-center justify-center shadow-md">
                {nodes[selectedNode].icon}
              </div>
              <span className="text-[11px] font-mono text-orange-400 font-bold">
                0{selectedNode + 1} / 0{nodes.length}
              </span>
            </div>

            <h4 className="text-xl font-bold text-white">
              {nodes[selectedNode].title}
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {nodes[selectedNode].detail}
            </p>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">Included in DG Growth Retainers</span>
              <Link
                href="/request-quote"
                className="text-xs font-bold text-orange-400 hover:text-orange-300 inline-flex items-center gap-1"
              >
                Launch Campaign <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
