import React from 'react';
import type { Metadata } from 'next';
import { ProjectInquiryForm } from '@/components/forms/ProjectInquiryForm';
import { companyConfig } from '@/lib/data/company';
import { FileText, ShieldCheck, Zap, Lock } from 'lucide-react';

export const metadata: Metadata = {
  title: `Request a Project Quote | ${companyConfig.companyName}`,
  description: 'Submit your project requirements, budget, and timeline to receive a customized technical proposal and milestone plan.',
};

export default function RequestQuotePage({
  searchParams
}: {
  searchParams: { service?: string; industry?: string };
}) {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Tailored Proposal
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Request a Project Quote
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Tell us about your goals, features, and target launch date. We will analyze your specifications and respond with an exact milestone plan and budget breakdown within 24 hours.
          </p>
        </div>

        {/* Guarantees */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3 text-xs text-slate-700">
            <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>NDA protected confidentiality</span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3 text-xs text-slate-700">
            <Zap className="w-4 h-4 text-orange-600 shrink-0" />
            <span>24-Hour turnaround proposal</span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3 text-xs text-slate-700">
            <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Detailed milestone scope breakdowns</span>
          </div>
        </div>

        {/* The Inquiry Form */}
        <div>
          <ProjectInquiryForm defaultService={searchParams.service} />
        </div>

      </div>
    </div>
  );
}
