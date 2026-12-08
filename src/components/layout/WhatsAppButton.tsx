'use client';

import React, { useState } from 'react';
import { companyConfig, whatsappWorkOptions, getWhatsAppRedirectUrl } from '@/lib/data/company';
import { MessageCircle, X, Send, Sparkles, PhoneCall, HelpCircle, FileText, ArrowRight } from 'lucide-react';

export const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState<string>(whatsappWorkOptions[1]);

  const quickOptions = [
    {
      title: 'Discuss Project Requirements',
      text: 'Discuss Project Requirements',
      icon: <FileText className="w-4 h-4 text-orange-600" />
    },
    {
      title: 'Request a Quick Quotation',
      text: 'Request a Quick Quotation',
      icon: <Sparkles className="w-4 h-4 text-indigo-600" />
    },
    {
      title: 'Book a Free Consultation',
      text: 'Book a Free 30-Min Consultation',
      icon: <PhoneCall className="w-4 h-4 text-emerald-600" />
    },
    {
      title: 'General Questions / Support',
      text: 'General Questions / Support',
      icon: <HelpCircle className="w-4 h-4 text-amber-600" />
    }
  ];

  const handleOpenWhatsApp = (introNote?: string) => {
    const url = getWhatsAppRedirectUrl(selectedWork, introNote);
    window.open(url, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Quick Action Popup Modal */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center font-bold">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900">Chat on WhatsApp</h4>
                <p className="text-[11px] text-emerald-600 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Team Online &bull; Quick Response
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-600 pt-3 pb-2 leading-relaxed">
            Welcome to <strong>{companyConfig.fullName}</strong>! Select your type of work and chat option:
          </p>

          <div className="mb-3">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Type of Working Selection
            </label>
            <select
              value={selectedWork}
              onChange={(e) => setSelectedWork(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:border-emerald-500"
            >
              {whatsappWorkOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            {quickOptions.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleOpenWhatsApp(opt.text)}
                className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-emerald-300 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  {opt.icon}
                  <span className="text-xs font-medium text-slate-700 group-hover:text-slate-900">
                    {opt.title}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 transition-transform group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200">
            <button
              onClick={() => handleOpenWhatsApp()}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              Open Direct WhatsApp Chat
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Chat on WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-xl shadow-emerald-500/30 hover:scale-105 transition-all duration-300"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-300"></span>
        </span>
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-7 h-7" />}
      </button>
    </div>
  );
};
