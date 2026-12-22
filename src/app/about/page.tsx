import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Sparkles,
  Target,
  Eye,
  ShieldCheck,
  Code2,
  Users,
  Globe2,
  ArrowRight,
  CheckCircle2,
  Rocket
} from 'lucide-react';
import { companyConfig } from '@/lib/data/company';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';

export const metadata: Metadata = {
  title: `About Us | ${companyConfig.companyName}`,
  description: 'Learn about DG (Digital Growth): Your Complete Digital Growth & Technology Partner. We Turn Ideas Into Digital Solutions.',
};

export default function AboutPage() {
  const values = [
    {
      title: 'Obsession with Business Outcomes',
      desc: 'We do not build technology for the sake of technology. Every line of code, design element, and ad campaign is calibrated to increase your bottom line.'
    },
    {
      title: 'Uncompromising Code & Design Quality',
      desc: 'We uphold strict architectural discipline: semantic HTML, modern TypeScript, resilient API layers, and pixel-perfect responsive layouts.'
    },
    {
      title: 'Radical Transparency',
      desc: 'Zero hidden fees, zero hostage-taking of intellectual property. You receive 100% full ownership of your repository, documentation, and cloud assets.'
    },
    {
      title: 'Long-Term Partnership',
      desc: 'We treat your business as our own. Beyond initial deployment, we provide continuous monitoring, bug fixing, and growth iteration.'
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            About Our Agency
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Your Complete Digital Growth &amp; Technology Partner
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {companyConfig.coreMessage} We help startups, medium businesses, and enterprises build high-performance web applications, scalable software architectures, and data-driven marketing funnels.
          </p>
        </div>

        {/* Studio Visual Showcase */}
        <div className="rounded-3xl bg-white border border-slate-200 p-4 sm:p-6 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 bg-orange-50/40">
              <img
                src="/images/about-studio-visual.svg"
                alt="DG Digital Growth Studio & Collaboration"
                className="w-full h-72 sm:h-80 object-cover"
              />
            </div>
            <div className="lg:col-span-5 space-y-4 p-2 sm:p-4">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
                Inside DG Studio
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                Strategy, Engineering &amp; Creative Production Under One Roof
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                From Pragati Nagar, Hyderabad to international clients worldwide, our multidisciplinary team combines conversion-focused UI/UX, scalable full-stack engineering, and performance marketing.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {['UI/UX Studio', 'Full-Stack Labs', 'AI Automation', 'Growth Marketing'].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 text-orange-700 border border-orange-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              To democratize world-class digital product engineering and high-ROI growth marketing for businesses of all scales—transforming ambitious ideas into reliable, secure, and revenue-generating digital systems.
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Our Vision</h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              To be recognized globally as the most trusted, agile, and technically proficient digital agency that bridges the gap between creative visual branding, modern software engineering, and measurable commercial growth.
            </p>
          </div>
        </div>

        {/* Company Core Values */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest font-semibold text-orange-600">
              Our Principles
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              The Principles That Guide Every Project
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <Tilt3DCard
                key={i}
                maxTilt={6}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-orange-300 shadow-sm transition-all"
                hoverInfo={{
                  badge: `Principle 0${i + 1}`,
                  title: v.title,
                  description: v.desc,
                  hint: 'Core DG Agency Standard'
                }}
              >
                <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center text-sm font-bold mb-4 font-mono">
                  0{i + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{v.desc}</p>
              </Tilt3DCard>
            ))}
          </div>
        </div>

        {/* Target Customers Section */}
        <div className="rounded-3xl bg-gradient-to-r from-orange-50 via-amber-50/50 to-indigo-50 border border-orange-200 p-8 sm:p-12">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest font-semibold text-orange-600">
              Who We Empower
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2 mb-4">
              Designed For Growing Businesses &amp; Visionary Creators
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Our multidisciplinary team adapts seamlessly to your operational stage:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                <span>Startups &amp; First-Time Entrepreneurs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                <span>Small &amp; Medium Enterprises (SMEs)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                <span>E-Commerce Brands &amp; D2C Sellers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                <span>Educational Institutions &amp; Students</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                <span>Real Estate Developers &amp; Agencies</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                <span>International Outsourcing &amp; Retainers</span>
              </div>
            </div>

            <div className="pt-8">
              <Link
                href="/request-quote"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs shadow-lg shadow-orange-600/25 transition-all"
              >
                <span>Partner With Us Today</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
