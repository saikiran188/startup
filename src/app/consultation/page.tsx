import React from 'react';
import type { Metadata } from 'next';
import { ConsultationBookingForm } from '@/components/forms/ConsultationBookingForm';
import { companyConfig } from '@/lib/data/company';
import { Video, Calendar, Clock, CheckCircle2, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: `Book a Free Consultation | ${companyConfig.companyName}`,
  description: 'Schedule a free 30-minute discovery consultation with our technical solutions architects.',
};

export default function ConsultationPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Complimentary 30-Minute Call
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Book a Free Discovery Consultation
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Discuss your technical requirements, architectural feasibility, budget estimates, and digital marketing roadmap with our senior team.
          </p>
        </div>

        {/* Benefits bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3 text-xs text-slate-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Zero obligation or sales pressure</span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3 text-xs text-slate-700">
            <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
            <span>Direct access to a senior solutions engineer</span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3 text-xs text-slate-700">
            <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Actionable scope &amp; milestone recommendations</span>
          </div>
        </div>

        {/* Form Container */}
        <div>
          <ConsultationBookingForm />
        </div>

      </div>
    </div>
  );
}
