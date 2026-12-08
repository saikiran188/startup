'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Calendar } from 'lucide-react';
import { Tilt3DCard } from '../ui/Tilt3DCard';
import { Reveal3D } from '../ui/MotionPrimitives';
import { MousePresenter } from '../ui/MousePresenter';

export const ConversionCTASection = () => {
  return (
    <section className="py-24 relative bg-transparent overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[420px] bg-gradient-to-r from-orange-400/15 via-amber-400/15 to-indigo-400/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MousePresenter
          label="DG Guide • Ready to Launch?"
          message="Book a free 30-minute strategy call or request a fixed-milestone quote today!"
        />
        <Reveal3D>
          <Tilt3DCard maxTilt={4} className="rounded-3xl bg-gradient-to-b from-orange-50/90 to-white border border-orange-200 p-8 sm:p-14 text-center shadow-xl relative overflow-hidden">
            <div style={{ transform: 'translateZ(20px)' }}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Turn Your Vision Into High-Growth Digital Reality</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-2xl mx-auto leading-tight">
                Have an Idea? Let&apos;s Make It Happen.
              </h2>

              <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
                Whether you&apos;re starting a new business, building a website, developing software, or looking for reliable IT support, our team is ready to help.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
                <Link
                  href="/request-quote"
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-semibold rounded-xl text-sm shadow-xl shadow-orange-600/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/consultation"
                  className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-800 font-semibold rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <Calendar className="w-4 h-4 text-orange-600" />
                  <span>Get a Free Quote</span>
                </Link>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-200 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Free 30-Min Strategy Call</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-500" />
                  <span>Transparent Scope &amp; Fixed Milestones</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span>100% IP &amp; Code Ownership</span>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </Reveal3D>
      </div>
    </section>
  );
};
