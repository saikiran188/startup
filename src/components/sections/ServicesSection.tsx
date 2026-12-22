'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { servicesData } from '@/lib/data/services';
import { IconRenderer } from '../ui/IconRenderer';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Tilt3DCard } from '../ui/Tilt3DCard';
import { Reveal3D } from '../ui/MotionPrimitives';
import { MousePresenter } from '../ui/MousePresenter';
import {
  ServiceStackShowcase,
  WebDesignMockupShowcase,
  MobileAppRibbonShowcase,
  DigitalMarketingOrbitShowcase,
} from '../visuals/AgencyShowcaseHub';

export const ServicesSection = () => {
  const [activeShowcase, setActiveShowcase] = useState<'stack' | 'web' | 'mobile' | 'marketing'>('stack');
  const serviceVisuals: Record<string, string> = {
    'digital-marketing': '/images/digital-marketing-visual.svg',
    'website-development': '/images/web-software-visual.svg',
    'software-development': '/images/ai-automation-visual.svg',
    'freelance-projects': '/images/freelance-mvp-visual.svg',
    'it-support': '/images/it-support-visual.svg',
    'video-creative': '/images/creative-video-visual.svg',
  };

  return (
    <section className="py-24 relative bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <MousePresenter
          align="left"
          label="DG Guide • 6 Core Divisions"
          message="Explore our six specialized divisions — move your mouse over any card for quick deliverables!"
        />
        <Reveal3D className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Complete Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
              Comprehensive Digital &amp; IT Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              From startups building their initial MVP to enterprises scaling mission-critical systems, our six core service divisions deliver end-to-end excellence.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-500 transition-colors"
          >
            View All Detailed Services <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal3D>

        {/* 6 Major Service Cards in 3x2 Grid with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <Reveal3D key={service.id} delay={index * 0.07}>
              <Tilt3DCard
                glareColor="rgba(234, 88, 12, 0.12)"
                className="rounded-2xl glass-card p-7 flex flex-col justify-between"
                hoverInfo={{
                  badge: service.category,
                  title: service.title,
                  description: service.tagline,
                  highlights: service.deliverables.slice(0, 3),
                  hint: 'Click "Learn More" or "Get Quote" on this card →'
                }}
              >
                <div style={{ transform: 'translateZ(18px)' }} className="flex-1 flex flex-col justify-between">
                  <div>
                    {/* Visual Banner */}
                    <div className="mb-5 rounded-xl overflow-hidden border border-slate-200/80 bg-slate-50 h-40">
                      <img
                        src={serviceVisuals[service.id] || '/images/web-software-visual.svg'}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Header with Icon and Category Tag */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center shadow-sm">
                        <IconRenderer name={service.icon} className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                        {service.category}
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <h3 className="text-xl font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="text-xs text-orange-600 font-semibold mt-1 mb-3">
                      {service.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {service.shortDescription}
                    </p>

                    {/* Key Offerings List */}
                    <div className="space-y-2 mb-8 pt-4 border-t border-slate-100">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                        Key Offerings:
                      </span>
                      {service.keyOfferings.slice(0, 5).map((offering, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                          <span>{offering}</span>
                        </div>
                      ))}
                      {service.keyOfferings.length > 5 && (
                        <p className="text-[11px] text-slate-400 italic pl-5">
                          +{service.keyOfferings.length - 5} more specialized capabilities
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-xs font-semibold text-orange-600 hover:text-slate-900 flex items-center gap-1.5 transition-colors group/link"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>

                    <Link
                      href={`/request-quote?service=${encodeURIComponent(service.title)}`}
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-orange-600 hover:text-white text-slate-700 transition-colors border border-slate-200"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

        {/* Interactive Visual Showcase Tabs (Inspired by Top Agency Layouts) */}
        <div className="mt-20 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
                Interactive Solution Previews
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                See How We Build &amp; Scale Your Brand
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'stack', label: 'Growth Stack' },
                { id: 'web', label: 'Web Design' },
                { id: 'mobile', label: 'Mobile & SaaS' },
                { id: 'marketing', label: 'Marketing Hub' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveShowcase(tab.id as typeof activeShowcase)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeShowcase === tab.id
                      ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-orange-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {activeShowcase === 'stack' && <ServiceStackShowcase />}
          {activeShowcase === 'web' && <WebDesignMockupShowcase />}
          {activeShowcase === 'mobile' && <MobileAppRibbonShowcase />}
          {activeShowcase === 'marketing' && <DigitalMarketingOrbitShowcase />}
        </div>

      </div>
    </section>
  );
};
