'use client';

import React from 'react';
import {
  Users,
  Sliders,
  Award,
  BadgeDollarSign,
  Clock,
  Headphones,
  FileCheck2,
  TrendingUp,
} from 'lucide-react';
import { Tilt3DCard } from '../ui/Tilt3DCard';
import { Reveal3D } from '../ui/MotionPrimitives';
import { MousePresenter } from '../ui/MousePresenter';

export const WhyChooseUsSection = () => {
  const pillars = [
    {
      icon: <Users className="w-5 h-5 text-orange-600" />,
      title: 'Client-Focused Approach',
      description: 'We treat your business as our own. We actively listen to your goals, tailor every sprint to your needs, and prioritize your commercial success.'
    },
    {
      icon: <Sliders className="w-5 h-5 text-indigo-600" />,
      title: 'Customized Solutions',
      description: 'Zero generic templates or one-size-fits-all code. Every digital solution is architected bespoke to solve your distinct operational requirements.'
    },
    {
      icon: <Award className="w-5 h-5 text-cyan-600" />,
      title: 'Experienced Technical Team',
      description: 'Senior full-stack developers, UI/UX designers, AI specialists, and performance marketers equipped with enterprise-grade expertise.'
    },
    {
      icon: <BadgeDollarSign className="w-5 h-5 text-emerald-600" />,
      title: 'Affordable Engagement Models',
      description: 'Flexible packages including milestone fixed pricing, monthly developer retainers, and budget-friendly academic prototype sprints.'
    },
    {
      icon: <Clock className="w-5 h-5 text-amber-600" />,
      title: 'On-Time Delivery',
      description: 'Rigorous sprint discipline and transparent milestone roadmaps ensure your project is deployed on schedule without costly delays.'
    },
    {
      icon: <Headphones className="w-5 h-5 text-rose-600" />,
      title: 'Continuous Support',
      description: 'We do not abandon you post-launch. Enjoy dedicated SLA warranties, regular security patches, and on-demand maintenance.'
    },
    {
      icon: <FileCheck2 className="w-5 h-5 text-blue-600" />,
      title: 'Transparent Pricing',
      description: 'Clear milestone scopes with zero hidden fees. Detailed breakdowns so you know exactly where every dollar of your investment goes.'
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-teal-600" />,
      title: 'Scalable Technology',
      description: 'Architected with modern standards (Next.js, Python FastAPI, PostgreSQL) ensuring your platform handles millions of users effortlessly.'
    }
  ];

  return (
    <section className="py-24 relative bg-[#f8fafc]/80 backdrop-blur-[2px] border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal3D className="text-center max-w-3xl mx-auto mb-16">
          <MousePresenter
            label="DG Guide • Why Choose Us"
            message="Eight pillars that guarantee quality, speed, and transparent pricing on every build."
          />
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            The DG Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            We Don&apos;t Just Deliver Projects. We Build Digital Growth.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Here is why startups, SMEs, and visionary entrepreneurs trust us as their long-term digital growth and engineering partner.
          </p>
        </Reveal3D>

        {/* 8 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <Reveal3D key={index} delay={index * 0.05}>
              <Tilt3DCard
                glareColor="rgba(234, 88, 12, 0.1)"
                maxTilt={6}
                className="p-6 rounded-2xl glass-card"
                hoverInfo={{
                  badge: `DG Standard 0${index + 1}`,
                  title: pillar.title,
                  description: pillar.description,
                  hint: 'Included across all DG client engagements'
                }}
              >
                <div style={{ transform: 'translateZ(15px)' }}>
                  <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-4">
                    {pillar.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

      </div>
    </section>
  );
};
