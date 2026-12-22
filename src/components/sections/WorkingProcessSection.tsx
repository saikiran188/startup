'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { processSteps } from '@/lib/data/process';
import { CheckCircle2, Clock, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Reveal3D } from '../ui/MotionPrimitives';
import { MousePresenter } from '../ui/MousePresenter';

export const WorkingProcessSection = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section className="py-24 relative bg-[#f8fafc]/80 backdrop-blur-[2px] border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal3D className="text-center max-w-3xl mx-auto mb-16">
          <MousePresenter
            label="DG Guide • 7-Step Process"
            message="Click any step pill below to preview deliverables, activities, and timelines!"
          />
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Our Working Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            A Proven 7-Step Delivery Methodology
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            From initial concept to deployment and 24/7 ongoing support, we follow an agile, structured process that ensures predictable quality, zero surprises, and on-time launches.
          </p>
        </Reveal3D>

        {/* Step Navigation Pill Selector */}
        <div className="flex overflow-x-auto pb-4 gap-2 mb-10 no-scrollbar sm:justify-center">
          {processSteps.map((step, idx) => (
            <button
              key={step.number}
              onClick={() => setActiveStep(idx)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shrink-0 transition-all flex items-center gap-2 ${
                activeStep === idx
                  ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30 border border-orange-400/30'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <span className="font-mono text-xs opacity-75">{step.number}</span>
              <span>{step.title.split('&')[0]}</span>
            </button>
          ))}
        </div>

        {/* Active Step 3D Feature Box */}
        <div className="perspective-1200">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, rotateX: -6, y: 15 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: 6, y: -15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-[110px] pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl sm:text-5xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                      {processSteps[activeStep].number}
                    </span>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        {processSteps[activeStep].title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                        <Clock className="w-3.5 h-3.5 text-orange-500" />
                        <span>Estimated Duration: {processSteps[activeStep].duration}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {processSteps[activeStep].summary}
                  </p>

                  <div className="space-y-2.5 pt-2">
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold block">
                      Core Activities &amp; Standards:
                    </span>
                    {processSteps[activeStep].details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right side box: Deliverable Badge + 3D Workflow Visual */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm h-40 bg-orange-50/40">
                    <img
                      src="/images/process-workflow.jpg"
                      alt="DG 7-Step Agile Delivery Workflow"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4 shadow-inner">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-600">
                    <Sparkles className="w-4 h-4" />
                    <span>Phase Deliverable Handover</span>
                  </div>
                  <p className="text-lg font-bold text-slate-900">
                    {processSteps[activeStep].deliverable}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Every step culminates in tangible documentation or tested code assets that require your formal stakeholder sign-off before progressing.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/request-quote"
                      className="w-full py-2.5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-md shadow-orange-600/25"
                    >
                      Initiate Step 01 Discovery <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Horizontal Mini Timeline Overview */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {processSteps.map((step, idx) => (
            <button
              key={step.number}
              onClick={() => setActiveStep(idx)}
              className={`p-3 rounded-xl border text-left transition-all ${
                activeStep === idx
                  ? 'bg-orange-50 border-orange-300 shadow-md shadow-orange-100'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <span className="text-xs font-mono font-bold text-orange-600 block">{step.number}</span>
              <span className="text-xs font-medium text-slate-700 line-clamp-1">{step.title}</span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
