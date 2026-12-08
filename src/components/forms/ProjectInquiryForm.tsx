'use client';

import React, { useState } from 'react';
import { servicesData } from '@/lib/data/services';
import { companyConfig, getWhatsAppRedirectUrl } from '@/lib/data/company';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  FileText,
  UploadCloud,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  MessageCircle
} from 'lucide-react';
import Link from 'next/link';

interface FormProps {
  defaultService?: string;
}

export const ProjectInquiryForm: React.FC<FormProps> = ({ defaultService }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: 'India',
    serviceRequired: defaultService || servicesData[1].title,
    projectBudget: '$2,500 - $5,000',
    expectedTimeline: '1 Month',
    projectDescription: '',
    attachmentLink: '',
    website_url_honeypot: '' // spam trap
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const budgetOptions = [
    'Under $1,000 (Academic / Small Task)',
    '$1,000 - $2,500 (Basic Site / Mini Project)',
    '$2,500 - $5,000 (Standard Business Portal)',
    '$5,000 - $10,000 (Custom Web App / E-commerce)',
    '$10,000 - $25,000 (Enterprise / SaaS MVP)',
    '$25,000+ (Full-Scale Transformation)'
  ];

  const timelineOptions = [
    'Urgent (< 2 Weeks)',
    '1 Month',
    '2 - 3 Months',
    '3 - 6 Months',
    'Ongoing Retainer / Flexible'
  ];

  const countries = [
    'India',
    'United States',
    'United Kingdom',
    'Canada',
    'Australia',
    'Germany',
    'United Arab Emirates',
    'Singapore',
    'Other International'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit enquiry. Please try again.');
      }

      setSubmittedRef(data.referenceId);
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-3xl bg-white border border-emerald-300 p-8 sm:p-12 text-center space-y-6 shadow-sm animate-in fade-in duration-300">
        <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase tracking-wider font-semibold text-emerald-600">
            Submission Confirmed
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Thank You, {formData.fullName}!
          </h3>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            Your project requirements have been stored securely in our system. Our technical solutions director will review your scope and get back to you within 24 business hours.
          </p>
        </div>

        {/* Reference ID Badge */}
        <div className="inline-block p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left">
          <p className="text-xs text-slate-500">Enquiry Reference Number:</p>
          <p className="text-xl font-mono font-bold text-orange-600 tracking-wider">
            {submittedRef}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Please quote this reference in any follow-up communications.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={getWhatsAppRedirectUrl(formData.serviceRequired, `Project Enquiry Reference: ${submittedRef}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/25"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Connect on WhatsApp with Reference</span>
          </a>

          <button
            onClick={() => {
              setSubmittedRef(null);
              setFormData({
                fullName: '',
                companyName: '',
                email: '',
                phone: '',
                country: 'India',
                serviceRequired: servicesData[1].title,
                projectBudget: '$2,500 - $5,000',
                expectedTimeline: '1 Month',
                projectDescription: '',
                attachmentLink: '',
                website_url_honeypot: ''
              });
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200 transition-colors"
          >
            Submit Another Project
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6"
    >
      {/* Honeypot field - invisible to human users */}
      <input
        type="text"
        name="website_url_honeypot"
        value={formData.website_url_honeypot}
        onChange={(e) => setFormData({ ...formData, website_url_honeypot: e.target.value })}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Row 1: Full Name & Company Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Full Name <span className="text-orange-600">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="e.g. John Doe"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Company / Business Name
          </label>
          <input
            type="text"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            placeholder="e.g. Acme Innovations Ltd."
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
        </div>
      </div>

      {/* Row 2: Email & Phone Number */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Work Email Address <span className="text-orange-600">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@company.com"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Phone / WhatsApp Number <span className="text-orange-600">*</span>
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98765 43210 / +1..."
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
        </div>
      </div>

      {/* Row 3: Country & Service Required */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Country / Region <span className="text-orange-600">*</span>
          </label>
          <select
            value={formData.country}
            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 text-sm focus:outline-none"
          >
            {countries.map((c) => (
              <option key={c} value={c} className="bg-white text-slate-900">
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Service Required <span className="text-orange-600">*</span>
          </label>
          <select
            value={formData.serviceRequired}
            onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 text-sm focus:outline-none"
          >
            {servicesData.map((s) => (
              <option key={s.id} value={s.title} className="bg-white text-slate-900">
                {s.title}
              </option>
            ))}
            <option value="Multi-Service / Complete Transformation" className="bg-white text-slate-900">
              Multi-Service / Complete Transformation
            </option>
          </select>
        </div>
      </div>

      {/* Row 4: Budget & Expected Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Estimated Project Budget
          </label>
          <select
            value={formData.projectBudget}
            onChange={(e) => setFormData({ ...formData, projectBudget: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 text-sm focus:outline-none"
          >
            {budgetOptions.map((b) => (
              <option key={b} value={b} className="bg-white text-slate-900">
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Expected Timeline
          </label>
          <select
            value={formData.expectedTimeline}
            onChange={(e) => setFormData({ ...formData, expectedTimeline: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 text-sm focus:outline-none"
          >
            {timelineOptions.map((t) => (
              <option key={t} value={t} className="bg-white text-slate-900">
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Project Description */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
          Project Description & Goals <span className="text-orange-600">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={formData.projectDescription}
          onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
          placeholder="Describe what you want to build or achieve (key features, target audience, existing site link, or specific challenges)..."
          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
        />
      </div>

      {/* File Upload / Reference Link */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
          Project Document / Figma / Reference Link (Optional)
        </label>
        <div className="relative">
          <input
            type="text"
            value={formData.attachmentLink}
            onChange={(e) => setFormData({ ...formData, attachmentLink: e.target.value })}
            placeholder="Google Drive, Dropbox, Figma URL, or GitHub link"
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 placeholder-slate-400 text-sm focus:outline-none"
          />
          <UploadCloud className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        </div>
        <p className="text-[11px] text-slate-500 mt-1">
          You can share public Google Drive, Figma, or Dropbox links for wireframes and RFPs.
        </p>
      </div>

      {/* Trust & Submit */}
      <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Strict Non-Disclosure (NDA) Protected &bull; No Spam Guaranteed</span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-semibold rounded-xl text-sm shadow-xl shadow-orange-600/25 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Submitting Enquiry...</span>
            </div>
          ) : (
            <>
              <span>Submit Project Requirements</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
