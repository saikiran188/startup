import React from 'react';
import type { Metadata } from 'next';
import { companyConfig } from '@/lib/data/company';

export const metadata: Metadata = {
  title: `Privacy Policy | ${companyConfig.companyName}`,
  description: `Privacy policy and data governance practices of ${companyConfig.companyName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">
            Last updated: November 2026 &bull; Effective for all clients and website visitors
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 text-slate-700 text-sm leading-relaxed space-y-6 shadow-sm">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Introduction</h2>
            <p>
              {companyConfig.companyName} ("we", "our", or "us") respects your privacy and is committed to protecting the personal data and intellectual project documentation you provide when using our website and services.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Information We Collect</h2>
            <p>
              When you submit a project inquiry, book a consultation, or contact us, we collect:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600 text-xs sm:text-sm">
              <li>Full Name, Business/Company Name, Work Email, and Phone/WhatsApp Number.</li>
              <li>Country of operation and time zone preference.</li>
              <li>Project scope, budget range, timeline constraints, and reference links (Figma, GitHub, Drive).</li>
              <li>Technical usage data (standard browser telemetry, IP address, and cookie headers for spam prevention).</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. How We Use Your Information</h2>
            <p>
              Your data is utilized strictly to:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600 text-xs sm:text-sm">
              <li>Formulate technical project proposals, Scope of Work (SOW) documents, and milestone estimates.</li>
              <li>Coordinate discovery consultations and communicate development progress.</li>
              <li>Enforce spam prevention and maintain security integrity across our forms.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Confidentiality &amp; NDA Protection</h2>
            <p>
              We treat all project specifications, proprietary business ideas, wireframes, and source code repositories with strict confidentiality. We do not sell, rent, or trade your personal data or project briefs to third-party advertising networks. Mutual Non-Disclosure Agreements (NDAs) are gladly executed prior to deep architectural discussions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">5. Contact Information</h2>
            <p>
              If you have any questions regarding this Privacy Policy or wish to request data deletion, contact us at{' '}
              <a href={`mailto:${companyConfig.supportEmail}`} className="text-orange-600 underline hover:text-orange-700">
                {companyConfig.supportEmail}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
