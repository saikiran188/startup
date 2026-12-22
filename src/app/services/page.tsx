import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { servicesData } from '@/lib/data/services';
import { IconRenderer } from '@/components/ui/IconRenderer';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { companyConfig } from '@/lib/data/company';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';
import { ServiceStackShowcase } from '@/components/visuals/AgencyShowcaseHub';

export const metadata: Metadata = {
  title: `Our Services | ${companyConfig.companyName}`,
  description: 'Explore our 6 comprehensive service divisions: Digital Marketing, Web Development, Custom Software & AI, Freelancing & Academic Projects, IT Support & Maintenance, and Video Production.',
};

export default function ServicesPage() {
  const serviceVisuals: Record<string, string> = {
    'digital-marketing': '/images/digital-marketing-visual.svg',
    'website-development': '/images/web-software-visual.svg',
    'software-development': '/images/ai-automation-visual.svg',
    'freelance-projects': '/images/freelance-mvp-visual.svg',
    'it-support': '/images/it-support-visual.svg',
    'video-creative': '/images/creative-video-visual.svg',
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            End-to-End Capabilities
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Digital &amp; IT Services
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We provide deep technical expertise and creative production across six dedicated divisions. Click any service to explore detailed deliverables, technologies, and methodologies.
          </p>
        </div>

        {/* Interactive Growth Stack Visual */}
        <ServiceStackShowcase />

        {/* Services Full List */}
        <div className="space-y-12">
          {servicesData.map((service, index) => (
            <Tilt3DCard
              key={service.id}
              maxTilt={3}
              className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 hover:border-orange-300 transition-all duration-300 shadow-sm hover:shadow-md"
              hoverInfo={{
                badge: `Division 0${index + 1}`,
                title: service.title,
                description: service.tagline,
                highlights: service.deliverables.slice(0, 3),
                hint: 'Click "Service Page Details" or "Request Quote" →'
              }}
            >
              <div id={service.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left: Summary & Scope */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center">
                      <IconRenderer name={service.icon} className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                        Division 0{index + 1}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-orange-700 text-xs sm:text-sm font-medium">
                    {service.tagline}
                  </p>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {service.longDescription}
                  </p>

                  {/* Key Offerings Pill Cloud */}
                  <div className="pt-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                      Full Scope of Offerings:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.keyOfferings.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Visual, Deliverables, Technologies & CTA */}
                <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-5">
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-white h-40">
                    <img
                      src={serviceVisuals[service.id] || '/images/web-software-visual.svg'}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                      Standard Deliverables
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {service.deliverables.map((del, dIdx) => (
                        <li key={dIdx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-slate-200">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                      Technologies &amp; Tools
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {service.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-orange-50 text-orange-700 border border-orange-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex-1 py-2.5 text-center text-xs font-semibold bg-white hover:bg-slate-100 text-slate-800 rounded-xl border border-slate-200 transition-colors"
                    >
                      Service Page Details
                    </Link>

                    <Link
                      href={`/request-quote?service=${encodeURIComponent(service.title)}`}
                      className="flex-1 py-2.5 text-center text-xs font-semibold bg-orange-600 hover:bg-orange-500 text-white rounded-xl shadow-md shadow-orange-600/25 transition-colors"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>

              </div>
            </Tilt3DCard>
          ))}
        </div>

      </div>
    </div>
  );
}
