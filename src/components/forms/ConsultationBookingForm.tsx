'use client';

import React, { useState } from 'react';
import { servicesData } from '@/lib/data/services';
import {
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Video,
  ShieldCheck,
  Send
} from 'lucide-react';

export const ConsultationBookingForm = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    preferredDate: minDate,
    preferredTime: '11:00 AM IST',
    serviceInterested: servicesData[0].title,
    discussionTopic: '',
    company_fax_honeypot: ''
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const timeSlots = [
    '10:00 AM IST (04:30 AM UTC)',
    '11:30 AM IST (06:00 AM UTC)',
    '02:00 PM IST (08:30 AM UTC)',
    '04:00 PM IST (10:30 AM UTC)',
    '06:30 PM IST (01:00 PM UTC)',
    '08:30 PM IST (03:00 PM UTC - US Friendly)'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to book consultation.');
      }

      setSubmittedRef(data.referenceId);
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-3xl bg-white border border-emerald-300 p-8 sm:p-12 text-center space-y-6 shadow-sm animate-in fade-in duration-300">
        <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center">
          <Calendar className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase tracking-wider font-semibold text-emerald-600">
            Discovery Call Reserved
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Consultation Confirmed!
          </h3>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            We look forward to meeting with you on <strong className="text-slate-900">{formData.preferredDate}</strong> at <strong className="text-slate-900">{formData.preferredTime}</strong>.
          </p>
        </div>

        <div className="inline-block p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left">
          <p className="text-xs text-slate-500">Booking Reference:</p>
          <p className="text-xl font-mono font-bold text-orange-600">{submittedRef}</p>
          <p className="text-[11px] text-slate-500 mt-1">
            A Google Meet invitation has been staged for your email.
          </p>
        </div>

        <div className="pt-2">
          <button
            onClick={() => {
              setSubmittedRef(null);
            }}
            className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
          >
            Book Another Consultation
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
      <input
        type="text"
        name="company_fax_honeypot"
        value={formData.company_fax_honeypot}
        onChange={(e) => setFormData({ ...formData, company_fax_honeypot: e.target.value })}
        className="hidden"
        tabIndex={-1}
      />

      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Row 1: Name and Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Your Name <span className="text-orange-600">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 placeholder-slate-400 text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Email Address <span className="text-orange-600">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@example.com"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 placeholder-slate-400 text-sm focus:outline-none"
          />
        </div>
      </div>

      {/* Row 2: Phone & Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Phone / WhatsApp (Optional)
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 / +1..."
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 placeholder-slate-400 text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Company / Organization (Optional)
          </label>
          <input
            type="text"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            placeholder="Company or Startup Name"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 placeholder-slate-400 text-sm focus:outline-none"
          />
        </div>
      </div>

      {/* Row 3: Date & Time Picker */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Preferred Date <span className="text-orange-600">*</span>
          </label>
          <input
            type="date"
            required
            min={minDate}
            value={formData.preferredDate}
            onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Preferred Time Slot <span className="text-orange-600">*</span>
          </label>
          <select
            value={formData.preferredTime}
            onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 text-sm focus:outline-none"
          >
            {timeSlots.map((slot) => (
              <option key={slot} value={slot} className="bg-white text-slate-900">
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Service Interested In */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
          Primary Service Area
        </label>
        <select
          value={formData.serviceInterested}
          onChange={(e) => setFormData({ ...formData, serviceInterested: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 text-sm focus:outline-none"
        >
          {servicesData.map((s) => (
            <option key={s.id} value={s.title} className="bg-white text-slate-900">
              {s.title}
            </option>
          ))}
          <option value="General Technical Consulting" className="bg-white text-slate-900">
            General Technical Consulting / Feasibility
          </option>
        </select>
      </div>

      {/* Discussion Topic */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
          Key Discussion Points or Questions
        </label>
        <textarea
          rows={3}
          value={formData.discussionTopic}
          onChange={(e) => setFormData({ ...formData, discussionTopic: e.target.value })}
          placeholder="Briefly outline what you would like to explore during our 30-minute discovery call..."
          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 placeholder-slate-400 text-sm focus:outline-none"
        />
      </div>

      <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Video className="w-4 h-4 text-orange-600" />
          <span>Held via Google Meet / Zoom &bull; 30 Mins Free</span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-8 py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-semibold rounded-xl text-sm shadow-xl shadow-orange-600/25 transition-all flex items-center gap-2"
        >
          {loading ? 'Booking Call...' : 'Confirm Consultation'}
        </button>
      </div>
    </form>
  );
};
