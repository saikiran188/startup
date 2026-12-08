'use client';

import React from 'react';
import Link from 'next/link';
import { industriesData } from '@/lib/data/industries';
import { IconRenderer } from '../ui/IconRenderer';
import { ArrowRight } from 'lucide-react';
import { Tilt3DCard } from '../ui/Tilt3DCard';
import { Reveal3D } from '../ui/MotionPrimitives';
import { MousePresenter } from '../ui/MousePresenter';

export const IndustriesSection = () => {
  return (
    <section className="py-24 relative bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal3D className="text-center max-w-3xl mx-auto mb-16">
          <MousePresenter
            label="DG Guide • Industries"
            message="We build tailored digital platforms across 9 specialized global sectors."
          />
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Specialized Domain Knowledge
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Industries We Serve
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            We understand the distinct operational workflows, regulatory standards, and customer acquisition funnels across diverse global sectors.
          </p>
        </Reveal3D>

        {/* 9 Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industriesData.map((ind, idx) => (
            <Reveal3D key={ind.id} delay={idx * 0.05}>
              <Tilt3DCard
                maxTilt={6}
                className="p-6 rounded-2xl glass-card flex flex-col justify-between"
                hoverInfo={{
                  badge: 'Industry Focus',
                  title: ind.name,
                  description: ind.description,
                  highlights: ind.solutions.slice(0, 3),
                  hint: 'Click "Discuss Your Project" to tailor a solution →'
                }}
              >
                <div style={{ transform: 'translateZ(15px)' }} className="flex-1 flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center mb-5">
                      <IconRenderer name={ind.icon} className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {ind.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {ind.description}
                    </p>

                    {/* Targeted Solutions list */}
                    <div className="space-y-1.5 pt-3 border-t border-slate-200">
                      {ind.solutions.map((sol, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                          <span>{sol}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-slate-200 flex items-center justify-between">
                    <Link
                      href={`/request-quote?industry=${encodeURIComponent(ind.name)}`}
                      className="text-xs font-semibold text-orange-600 hover:text-orange-800 flex items-center gap-1 group/btn"
                    >
                      <span>Discuss Your Project</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

      </div>
    </section>
  );
};
