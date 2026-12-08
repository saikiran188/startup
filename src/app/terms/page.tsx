import React from 'react';
import type { Metadata } from 'next';
import { companyConfig } from '@/lib/data/company';

export const metadata: Metadata = {
  title: `Terms & Conditions | ${companyConfig.companyName}`,
  description: `Standard terms of service and commercial engagement policies for ${companyConfig.companyName}.`,
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-slate-500">
            Last updated: November 2026 &bull; Standard Engagement Terms
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 text-slate-700 text-sm leading-relaxed space-y-6 shadow-sm">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Engagement Overview</h2>
            <p>
              By accessing the {companyConfig.companyName} website or entering into a service agreement with us, you agree to comply with and be bound by the following terms and conditions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Project Scoping &amp; Deliverables</h2>
            <p>
              All website development, software engineering, marketing management, and creative production services are governed by written milestone roadmaps, Statements of Work (SOW), or project agreements specifying exact deliverables, timeline estimates, and payment milestones.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Intellectual Property (IP) Ownership</h2>
            <p>
              Upon complete settlement of agreed project milestone invoices, the client receives 100% full, exclusive ownership of all custom-developed source code, graphic designs, media files, and documentation created specifically for their project.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Payment Terms &amp; Milestones</h2>
            <p>
              Fixed-price projects adhere to milestone-based releases (e.g. initial deposit upon kickoff, progress milestones upon staging demo approval, and final release upon production deployment). Retainers and dedicated developer allocations are billed at the beginning of each monthly cycle.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">5. Warranty &amp; Post-Launch Support</h2>
            <p>
              Standard custom web and software builds include a 30-day post-launch warranty covering bug fixes and technical troubleshooting related to the agreed scope of work. Ongoing support after the warranty period is available through our dedicated maintenance retainers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">6. Inquiries &amp; Legal Notices</h2>
            <p>
              Direct all official inquiries regarding contractual terms to{' '}
              <a href={`mailto:${companyConfig.salesEmail}`} className="text-orange-600 underline hover:text-orange-700">
                {companyConfig.salesEmail}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
