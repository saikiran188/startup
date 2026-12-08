import React from 'react';
import type { Metadata } from 'next';
import { companyConfig, getWhatsAppRedirectUrl } from '@/lib/data/company';
import { Mail, Phone, MapPin, Clock, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import { ConsultationBookingForm } from '@/components/forms/ConsultationBookingForm';

export const metadata: Metadata = {
  title: `Contact Us | ${companyConfig.companyName}`,
  description: 'Reach out to DG (Digital Growth) for project inquiries, custom quotes, or technical consultations.',
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Let&apos;s Connect
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Get in Touch With Our Team
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Have a project in mind, need an urgent technical fix, or exploring a long-term technology partnership? We respond promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left: Contact Info & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-white border border-slate-200 space-y-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900">Direct Communication Channels</h2>
              
              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3 text-slate-600">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Email Inquiries</span>
                    <a href={`mailto:${companyConfig.salesEmail}`} className="text-slate-900 font-medium hover:text-orange-600 transition-colors">
                      {companyConfig.salesEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-600">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Phone Line</span>
                    <a href={`tel:${companyConfig.phone.replace(/[^0-9+]/g, '')}`} className="text-slate-900 font-medium hover:text-indigo-600 transition-colors">
                      {companyConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-600">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Office Location</span>
                    <p className="text-slate-900 font-medium">{companyConfig.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-600">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Operating Hours</span>
                    <p className="text-slate-900 font-medium">{companyConfig.workingHours}</p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Box */}
              <div className="pt-4 border-t border-slate-200">
                <a
                  href={getWhatsAppRedirectUrl(undefined, 'Direct Contact Page Inquiry')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Start WhatsApp Chat Instantly</span>
                </a>
              </div>
            </div>

            {/* Privacy note */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>We respect your privacy. No unsolicited promotional spam or third-party sharing.</span>
            </div>
          </div>

          {/* Right: Consultation Booking Form */}
          <div className="lg:col-span-7">
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 text-xs text-orange-800">
                <span className="font-semibold block mb-0.5">Looking for a direct project quote?</span>
                If you have a concrete project scope and budget, you can also use our{' '}
                <a href="/request-quote" className="underline font-bold text-orange-700 hover:text-orange-900">
                  Detailed Project Inquiry Form
                </a>.
              </div>

              <ConsultationBookingForm />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
