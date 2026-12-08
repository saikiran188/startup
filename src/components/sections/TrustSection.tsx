'use client';

import React from 'react';
import { Target, Lightbulb, MessageSquareCode, ShieldCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Tilt3DCard } from '../ui/Tilt3DCard';
import { Reveal3D } from '../ui/MotionPrimitives';
import { MousePresenter } from '../ui/MousePresenter';

export const TrustSection = () => {
  const valueProps = [
    {
      icon: <Target className="w-6 h-6 text-orange-600" />,
      title: 'Strategy-Driven Solutions',
      description: 'We do not build blindly. Every design choice, code module, and marketing campaign is engineered around measurable commercial outcomes.'
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-indigo-600" />,
      title: 'Creative & Technical Expertise',
      description: 'A seamless blend of world-class UI/UX aesthetic design, full-stack software architecture, and cinematic video production under one roof.'
    },
    {
      icon: <MessageSquareCode className="w-6 h-6 text-cyan-600" />,
      title: 'Transparent Communication',
      description: 'No technical jargon or hidden costs. You receive weekly milestone sprint demos, direct Slack/WhatsApp access, and continuous progress visibility.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      title: 'End-to-End Project Support',
      description: 'From initial market discovery and requirement analysis to cloud deployment and ongoing 24/7 SLA maintenance, we are with you for the long run.'
    }
  ];

  return (
    <section className="py-24 relative bg-[#f8fafc]/80 backdrop-blur-[2px] border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <Reveal3D className="text-center max-w-3xl mx-auto mb-16">
          <MousePresenter
            label="DG Guide • Value Proposition"
            message="Hover any card below to inspect how we turn strategy into measurable growth!"
          />
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Why Partner With Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            One Partner. Every Digital Solution.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Eliminate the hassle of juggling multiple vendors. We provide full-lifecycle technical and creative execution so you can focus entirely on growing your core business.
          </p>
        </Reveal3D>

        {/* 4 Value Proposition Cards with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueProps.map((prop, index) => (
            <Reveal3D key={index} delay={index * 0.08}>
              <Tilt3DCard
                glareColor="rgba(234, 88, 12, 0.12)"
                className="rounded-2xl glass-card p-6"
                hoverInfo={{
                  badge: `Pillar 0${index + 1}`,
                  title: prop.title,
                  description: prop.description,
                  highlights: [
                    'Dedicated Milestone Accountability',
                    'Measurable Business ROI Focus',
                    'Full Documentation & Handover'
                  ],
                  hint: 'Click "Request a Proposal" below to get started →'
                }}
              >
                <div style={{ transform: 'translateZ(20px)' }}>
                  <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-5 shadow-sm">
                    {prop.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {prop.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {prop.description}
                  </p>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

        {/* Bottom Banner */}
        <Reveal3D delay={0.2}>
          <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-orange-50 via-white to-indigo-50 border border-orange-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
            <div>
              <h4 className="text-base font-bold text-slate-900">
                Ready to accelerate your company’s digital growth?
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                Get an actionable project roadmap and accurate budget estimate.
              </p>
            </div>
            <Link
              href="/request-quote"
              className="shrink-0 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold shadow-md shadow-orange-600/20 transition-all flex items-center gap-1.5"
            >
              Request a Proposal <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal3D>

      </div>
    </section>
  );
};
