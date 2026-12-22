import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { servicesData } from '@/lib/data/services';
import { IconRenderer } from '@/components/ui/IconRenderer';
import { ProjectInquiryForm } from '@/components/forms/ProjectInquiryForm';
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  Cpu,
  Layers,
  Calendar
} from 'lucide-react';
import { companyConfig, getWhatsAppRedirectUrl } from '@/lib/data/company';
import {
  ServiceStackShowcase,
  WebDesignMockupShowcase,
  MobileAppRibbonShowcase,
  DigitalMarketingOrbitShowcase,
} from '@/components/visuals/AgencyShowcaseHub';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return servicesData.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = servicesData.find((s) => s.slug === params.slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: `${service.title} | ${companyConfig.companyName}`,
    description: service.shortDescription,
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = servicesData.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Service Hero Banner */}
        <div className="relative rounded-3xl bg-gradient-to-br from-orange-50 via-white to-slate-50 border border-orange-200 p-8 sm:p-14 overflow-hidden shadow-sm">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-orange-400/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold">
              <IconRenderer name={service.icon} className="w-3.5 h-3.5" />
              <span>Dedicated Service Division</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {service.title}
            </h1>

            <p className="text-base sm:text-lg text-orange-700 font-medium">
              {service.tagline}
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {service.longDescription}
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href="#inquire"
                className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-orange-600/25 transition-all flex items-center gap-2"
              >
                <span>Get a Custom Proposal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <Link
                href="/consultation"
                className="px-6 py-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-xs rounded-xl transition-colors flex items-center gap-2 shadow-sm"
              >
                <Calendar className="w-3.5 h-3.5 text-orange-600" />
                <span>Book 30-Min Call</span>
              </Link>
            </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-orange-200/80 bg-white shadow-lg">
                <img
                  src={serviceVisuals[service.id] || '/images/web-software-visual.svg'}
                  alt={service.title}
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tailored Interactive Visual Showcase for This Service */}
        <div>
          {service.slug === 'digital-marketing-seo' && <DigitalMarketingOrbitShowcase />}
          {service.slug === 'website-development' && <WebDesignMockupShowcase />}
          {(service.slug === 'it-software-development' || service.slug === 'freelancing-project-development') && (
            <MobileAppRibbonShowcase />
          )}
          {service.slug !== 'digital-marketing-seo' &&
            service.slug !== 'website-development' &&
            service.slug !== 'it-software-development' &&
            service.slug !== 'freelancing-project-development' && <ServiceStackShowcase />}
        </div>

        {/* Detailed Grid: Key Offerings & Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Offerings */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                What We Build &amp; Deliver
              </h2>
              <div className="space-y-3">
                {service.keyOfferings.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex items-start gap-3 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900">{item}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Audience */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <h3 className="text-base font-bold text-slate-900 mb-3">
                Ideal For
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                {service.targetAudience.map((aud, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    <span>{aud}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Service FAQs */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">
                Frequently Asked About This Service
              </h2>
              <div className="space-y-3">
                {service.faqs.map((faq, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2"
                  >
                    <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-orange-600 shrink-0" />
                      {faq.question}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Tech Box & Deliverables */}
          <div className="lg:col-span-5 space-y-6">
            <div className="sticky top-28 space-y-6">
              
              {/* Deliverables Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-orange-600" />
                  Standard Deliverables
                </h3>
                <ul className="space-y-2 text-xs text-slate-600">
                  {service.deliverables.map((del, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-indigo-600" />
                  Technologies &amp; Frameworks
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {service.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded text-xs font-mono bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-slate-600 space-y-2">
                <span className="font-semibold text-emerald-700 block">
                  Need quick feasibility feedback?
                </span>
                <p className="text-[11px] text-slate-600">
                  Chat directly with our solutions team on WhatsApp regarding this service.
                </p>
                <a
                  href={getWhatsAppRedirectUrl(service.title, `Service Inquiry: ${service.title}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-900 font-semibold pt-1"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Dedicated Request Quote Form on Service Page */}
        <div id="inquire" className="pt-10 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-widest font-semibold text-orange-600">
              Get Started
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">
              Request a Proposal for {service.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Fill in your details below and we will prepare a customized technical proposal and milestone plan.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <ProjectInquiryForm defaultService={service.title} />
          </div>
        </div>

      </div>
    </div>
  );
}
