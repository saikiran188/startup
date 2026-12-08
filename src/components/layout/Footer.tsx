import React from 'react';
import Link from 'next/link';
import { servicesData } from '@/lib/data/services';
import { companyConfig } from '@/lib/data/company';
import { Mail, Phone, MapPin, Clock, ArrowRight, ShieldCheck } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#f8fafc]/95 backdrop-blur-md border-t border-slate-200 pt-16 pb-12 text-slate-600 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200">
          {/* Column 1: Company Profile */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl overflow-hidden border border-orange-500/30 bg-[#0d0d10] p-0.5">
                <img
                  src="/images/dg-logo.jpg"
                  alt="DG Digital Growth Logo"
                  className="w-full h-full object-cover rounded-[10px]"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-slate-900 flex items-center gap-1.5">
                  DG <span className="text-orange-600 font-semibold text-sm">Digital Growth</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
                  Grow Digital &bull; Grow More
                </span>
              </div>
            </Link>

            <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
              We turn ideas into digital solutions. From powerful web platforms and intelligent custom software to performance marketing and cinematic media, we build and scale high-growth brands globally.
            </p>

            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <Mail className="w-4 h-4 text-orange-600 shrink-0" />
                <span>{companyConfig.salesEmail}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>{companyConfig.phone}</span>
              </div>
              <div className="flex items-start gap-2 text-slate-700">
                <MapPin className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                <span>{companyConfig.address}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{companyConfig.workingHours}</span>
              </div>
            </div>
          </div>

          {/* Column 2: All Services */}
          <div className="space-y-3">
            <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider">
              Core Services
            </h3>
            <ul className="space-y-2 text-xs">
              {servicesData.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="hover:text-orange-600 transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400/60 group-hover:bg-orange-600"></span>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider">
              Company &amp; Process
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-orange-600 transition-colors">
                  About Our Agency
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-orange-600 transition-colors">
                  Featured Portfolio
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-orange-600 transition-colors">
                  Our 7-Step Process
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-orange-600 transition-colors">
                  Pricing &amp; Engagement Models
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-orange-600 transition-colors">
                  Insights &amp; Tech Blog
                </Link>
              </li>
              <li>
                <Link href="/consultation" className="hover:text-orange-600 transition-colors">
                  Book Free Consultation
                </Link>
              </li>
              <li>
                <Link href="/request-quote" className="hover:text-orange-600 transition-colors">
                  Request a Project Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Engagement & Trust */}
          <div className="space-y-3">
            <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider">
              Engagement
            </h3>
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 text-xs shadow-sm">
              <div className="flex items-center gap-2 text-emerald-600 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Client Guarantee</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                100% intellectual property ownership, strict non-disclosure agreement (NDA), and milestone-based transparent billing.
              </p>
              <Link
                href="/request-quote"
                className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-500 font-semibold text-xs pt-1"
              >
                Start Your Project <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="pt-2">
              <Link
                href="/admin"
                className="text-[11px] text-slate-500 hover:text-slate-800 underline"
              >
                Owner Portal / Admin Login
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} {companyConfig.fullName}. All rights reserved. {companyConfig.coreMessage}
          </p>
          <div className="flex items-center space-x-6">
            <Link href="/privacy-policy" className="hover:text-slate-800 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-800 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/contact" className="hover:text-slate-800 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
