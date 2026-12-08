'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Rocket,
  Smile,
  ShieldCheck,
  Play,
  Palette,
  Code2,
  Cpu,
  TrendingUp,
} from 'lucide-react';

export const HeroSection = () => {
  const stageRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 200 });

  const rotateX = useTransform(smoothY, [0, 1], [6, -6]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const miniCards = [
    {
      icon: <Rocket className="w-4 h-4 text-orange-600" />,
      bg: 'bg-orange-100',
      title: 'End-to-End Delivery',
      desc: 'Strategy, design, code & cloud launch.',
    },
    {
      icon: <Smile className="w-4 h-4 text-indigo-600" />,
      bg: 'bg-indigo-100',
      title: 'Client-First Focus',
      desc: 'Transparent milestones & direct access.',
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />,
      bg: 'bg-emerald-100',
      title: 'Experience You Trust',
      desc: '100% IP ownership & scalable code.',
    },
  ];

  const whatWeDo = [
    { icon: <Palette className="w-3.5 h-3.5 text-orange-600" />, title: 'UI/UX Design', desc: 'Intuitive user-centered interfaces.' },
    { icon: <Code2 className="w-3.5 h-3.5 text-orange-600" />, title: 'Web Development', desc: 'Fast Next.js & React platforms.' },
    { icon: <Cpu className="w-3.5 h-3.5 text-orange-600" />, title: 'Software & AI', desc: 'Custom SaaS, APIs & automation.' },
    { icon: <TrendingUp className="w-3.5 h-3.5 text-orange-600" />, title: 'SEO & Marketing', desc: 'Data-driven lead generation.' },
  ];

  return (
    <section
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[94vh] flex items-center justify-center pt-28 pb-20 overflow-hidden bg-gradient-to-br from-[#fff5ee] via-white to-[#fff0e5]/60"
    >
      {/* Decorative Ambient Orbs & Rings (inspired by modern agency layout) */}
      <div className="absolute -top-24 right-[18%] w-72 h-72 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 opacity-85 blur-[2px] pointer-events-none hidden lg:block" />
      <div className="absolute top-28 left-[30%] w-9 h-9 rounded-full bg-orange-300/60 blur-[1px] pointer-events-none hidden md:block" />
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[42%] -right-10 w-36 h-36 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 opacity-80 blur-md pointer-events-none hidden lg:block"
      />
      <div className="absolute top-16 left-1/4 w-[520px] h-[520px] rounded-full border border-orange-200/40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* LEFT COLUMN: Editorial Headline, Pill CTA & 3 Mini Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6 text-center lg:text-left"
          >
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 text-slate-700 text-[11px] font-bold tracking-wider uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>UI/UX Design &bull; Web &amp; Software &bull; Growth</span>
            </div>

            {/* Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl xl:text-[3.4rem] font-extrabold tracking-tight text-slate-900 leading-[1.08]">
                Transform Your Ideas{' '}
                <span className="block text-orange-600">
                  Into Digital Success.
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-slate-600 pt-1">
                that Inspire &amp; Engage
              </p>
            </div>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              From powerful websites and intelligent software to digital marketing and creative production, we help businesses build, grow, and succeed in the digital world.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                href="/request-quote"
                className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-full text-sm shadow-lg shadow-orange-600/25 hover:-translate-y-0.5 transition-all group"
              >
                <span>Start Your Project</span>
                <span className="w-7 h-7 rounded-full bg-white text-orange-600 flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                href="/services"
                className="px-5 py-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold rounded-full text-xs sm:text-sm shadow-sm transition-colors"
              >
                Explore Our Services
              </Link>

              <Link
                href="/consultation"
                className="px-3 py-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-orange-600 transition-colors"
              >
                Book a Free Consultation
              </Link>
            </div>

            {/* 3 Mini White Cards (matching reference layout) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-left">
              {miniCards.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/95 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-orange-200 transition-all"
                >
                  <div className={`w-8 h-8 rounded-full ${item.bg} flex items-center justify-center mb-3`}>
                    {item.icon}
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 leading-snug mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Layered Tilted 3D Agency Showcase Stack */}
          <div className="lg:col-span-7 relative perspective-1200">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: -2.5 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative space-y-4 max-w-2xl mx-auto will-change-transform"
            >
              {/* CARD 1: Top White Website Mockup Card */}
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/10 p-5 sm:p-6">
                {/* Mini Nav */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 text-[11px]">
                  <span className="font-black text-slate-900 tracking-tight">DG.</span>
                  <div className="hidden sm:flex items-center gap-4 text-slate-500 font-medium">
                    <span>Home</span>
                    <span>Services</span>
                    <span>Work</span>
                    <span>About</span>
                    <span>Blog</span>
                  </div>
                  <Link
                    href="/contact"
                    className="px-3 py-1 rounded-full bg-orange-600 text-white font-semibold text-[10px]"
                  >
                    Let&apos;s Talk
                  </Link>
                </div>

                {/* Mockup Hero Content */}
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-12 sm:col-span-7 space-y-2.5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600">
                      WE DESIGN
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                      Websites that <span className="text-orange-600 block">Drive Results</span>
                    </h2>
                    <p className="text-[11px] text-slate-500 leading-relaxed max-w-xs">
                      A creative UI/UX design and development studio building digital products that grow brands.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <Link
                        href="/projects"
                        className="px-3.5 py-1.5 rounded-full bg-orange-600 text-white text-[10px] font-semibold shadow-sm"
                      >
                        View Our Work
                      </Link>
                      <Link
                        href="/services"
                        className="px-3.5 py-1.5 rounded-full border border-slate-200 text-slate-700 text-[10px] font-semibold inline-flex items-center gap-1"
                      >
                        Our Services <ArrowRight className="w-2.5 h-2.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Visual Block + Floating Growth Card */}
                  <div className="col-span-12 sm:col-span-5 relative">
                    <div className="h-36 sm:h-40 rounded-[28px] bg-gradient-to-br from-sky-100 via-orange-100 to-orange-200 overflow-hidden relative flex items-end p-3">
                      {/* Architectural Abstract Shapes */}
                      <div className="w-20 h-28 bg-gradient-to-t from-orange-600 to-orange-400 rounded-tr-2xl shadow-lg transform -skew-y-6" />
                      <div className="w-12 h-20 bg-gradient-to-t from-amber-500 to-orange-300 rounded-t-xl ml-1 opacity-85" />
                    </div>

                    {/* Floating Sparkline Card */}
                    <div className="absolute -bottom-2 right-2 w-32 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg p-2.5">
                      <span className="text-[9px] text-slate-500 font-semibold block">Growth Engine</span>
                      <span className="text-xs font-extrabold text-slate-900 block">High Intent</span>
                      <svg viewBox="0 0 100 28" className="w-full h-5 mt-1" fill="none">
                        <path
                          d="M2 24 C20 22, 32 10, 48 16 C64 22, 78 6, 98 4"
                          stroke="#ea580c"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 2: Middle Dark Contrast Feature Card */}
              <div className="rounded-2xl bg-slate-950 text-white p-5 sm:p-6 shadow-2xl grid grid-cols-12 gap-4 items-center overflow-hidden relative">
                <div className="col-span-12 sm:col-span-7 space-y-2 relative z-10">
                  <h3 className="text-lg sm:text-xl font-bold leading-snug">
                    We Create Solutions for Modern Brands
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Strategy. Design. Development. All in one place.
                  </p>
                  <div className="pt-1">
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-2 text-[11px] font-semibold text-white hover:text-orange-400 transition-colors"
                    >
                      <span className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                        <Play className="w-2.5 h-2.5 fill-current" />
                      </span>
                      <span>Explore Showcase</span>
                    </Link>
                  </div>
                </div>

                {/* 3D Glossy Spheres Composition */}
                <div className="col-span-12 sm:col-span-5 relative h-24 sm:h-28 flex items-center justify-end">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-orange-700 shadow-lg relative z-20 -mr-3 -mt-6" />
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-100 to-slate-400 shadow-xl relative z-10 mt-4 -mr-4" />
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 border border-white/10 shadow-lg relative z-20 -mt-2" />
                </div>
              </div>

              {/* CARD 3: Bottom White "What We Do" Card */}
              <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xl p-5 sm:p-6">
                <h3 className="text-sm font-extrabold text-slate-900 mb-3.5">
                  What We Do
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {whatWeDo.map((cap, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="w-7 h-7 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center">
                        {cap.icon}
                      </div>
                      <h4 className="text-[11px] font-bold text-slate-900">{cap.title}</h4>
                      <p className="text-[10px] text-slate-500 leading-snug">{cap.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
