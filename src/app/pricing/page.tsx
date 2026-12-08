import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { pricingModels } from '@/lib/data/pricing';
import { CheckCircle2, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { companyConfig } from '@/lib/data/company';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';

export const metadata: Metadata = {
  title: `Pricing & Engagement Models | ${companyConfig.companyName}`,
  description: 'Explore transparent pricing options: Fixed-Price Project milestones, Dedicated Developers, Hourly Retainers, and Academic/Prototype packages.',
};

export default function PricingPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Transparent Engagements
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Flexible Pricing &amp; Partnership Models
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We adapt to your budget, project lifecycle, and team structure. Choose from fixed milestones, dedicated developer retainers, or fast prototype sprints.
          </p>
        </div>

        {/* 4 Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pricingModels.map((model) => (
            <Tilt3DCard
              key={model.id}
              maxTilt={5}
              className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 flex flex-col justify-between hover:border-orange-300 transition-all duration-300 shadow-sm hover:shadow-md"
              hoverInfo={{
                badge: model.engagementType,
                title: model.title,
                description: `Best for: ${model.bestFor}`,
                highlights: model.features.slice(0, 3),
                hint: `Click "${model.ctaText}" to proceed →`
              }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-orange-50 text-orange-700 border border-orange-200">
                    {model.engagementType}
                  </span>
                  {model.badge && (
                    <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      {model.badge}
                    </span>
                  )}
                </div>

                <h2 className="text-2xl font-bold text-slate-900">{model.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {model.tagline}
                </p>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                  <strong className="text-slate-900">Best for:</strong> {model.bestFor}
                </div>

                {/* Features list */}
                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                    Package Inclusions:
                  </span>
                  {model.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200">
                <Link
                  href={model.ctaLink}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-orange-600/25 transition-all"
                >
                  <span>{model.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                100% Transparent Billing Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
                No surprises, no unauthorized hours. All milestones require explicit sign-off before invoice generation. Strict NDA contracts protect your intellectual property.
              </p>
            </div>
          </div>

          <Link
            href="/consultation"
            className="shrink-0 px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-semibold text-xs border border-slate-200 transition-colors shadow-sm"
          >
            Discuss Custom Engagement
          </Link>
        </div>

      </div>
    </div>
  );
}
