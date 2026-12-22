import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { processSteps } from '@/lib/data/process';
import { CheckCircle2, Clock, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { companyConfig } from '@/lib/data/company';

export const metadata: Metadata = {
  title: `Our Working Process | ${companyConfig.companyName}`,
  description: 'Learn about our 7-step digital delivery methodology: from discovery and requirement analysis to design, engineering, QA, deployment, and ongoing SLA support.',
};

export default function ProcessPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Methodology &amp; Standards
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our 7-Step Delivery Process
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We follow a structured, agile delivery framework designed to eliminate guesswork, control budgets, maintain code standards, and deliver on time.
          </p>
        </div>

        {/* Process 3D Visual Banner */}
        <div className="rounded-3xl bg-white border border-slate-200 p-4 sm:p-6 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 bg-orange-50/40">
              <img
                src="/images/process-workflow.jpg"
                alt="DG 7-Step Agile Delivery Workflow"
                className="w-full h-64 sm:h-72 object-cover"
              />
            </div>
            <div className="lg:col-span-5 space-y-3 p-2">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
                Predictable Execution
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Milestone-Driven Transparency From Day 1
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every phase produces a verifiable deliverable—from wireframes and architecture specs to staging builds and production cloud launches.
              </p>
            </div>
          </div>
        </div>

        {/* Steps List */}
        <div className="space-y-8">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 shadow-sm space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Number & Header */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl sm:text-4xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                      Step {step.number}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                      {step.title}
                    </h2>
                  </div>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {step.summary}
                  </p>

                  <div className="space-y-2 pt-2">
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold block">
                      Key Activities:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {step.details.map((d, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Duration & Deliverable Box */}
                <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
                  <div className="flex items-center gap-2 text-xs text-orange-600 font-semibold">
                    <Clock className="w-4 h-4" />
                    <span>Estimated Timeline: {step.duration}</span>
                  </div>

                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold block">
                      Milestone Deliverable:
                    </span>
                    <p className="text-sm font-bold text-slate-900 mt-1">
                      {step.deliverable}
                    </p>
                  </div>

                  <p className="text-[11px] text-slate-500">
                    Formally submitted and verified by you before progressing to the subsequent milestone.
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-orange-50 via-amber-50/50 to-indigo-50 border border-orange-200 max-w-3xl mx-auto space-y-4">
          <h3 className="text-2xl font-bold text-slate-900">Ready to initiate Step 01 Discovery?</h3>
          <p className="text-sm text-slate-600">
            Book a complimentary 30-minute discovery consultation to define requirements and timelines.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/consultation"
              className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs shadow-lg shadow-orange-600/25 transition-colors"
            >
              Book Free Consultation
            </Link>
            <Link
              href="/request-quote"
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs border border-slate-200 transition-colors shadow-sm"
            >
              Request Detailed Proposal
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
