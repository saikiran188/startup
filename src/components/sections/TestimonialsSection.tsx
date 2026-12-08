'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsData } from '@/lib/data/testimonials';
import { Quote, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { Reveal3D } from '../ui/MotionPrimitives';
import { MousePresenter } from '../ui/MousePresenter';

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 relative bg-[#f8fafc]/80 backdrop-blur-[2px] border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal3D className="text-center max-w-3xl mx-auto mb-16">
          <MousePresenter
            label="DG Guide • Quality Standards"
            message="Use the arrows below to browse our sample client experience demonstrations."
          />
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Client Experience &amp; Quality Focus
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Committed to Uncompromising Client Satisfaction
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            We prioritize transparent communication, clean code, and tangible growth outcomes. Below are sample review demonstrations representing our quality standards.
          </p>
        </Reveal3D>

        {/* Testimonial Carousel Card with 3D Flip Transition */}
        <div className="max-w-4xl mx-auto perspective-1200">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, rotateY: 8, scale: 0.97 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: -8, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 shadow-xl"
            >
              {/* Disclaimer notice */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-medium mb-6">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Sample Demonstrative Placeholder — Awaiting Live Client Reviews</span>
              </div>

              <div className="mb-6">
                <Quote className="w-10 h-10 text-orange-400/50" />
              </div>

              <p className="text-base sm:text-xl text-slate-700 font-medium leading-relaxed mb-8 italic">
                &ldquo;{testimonialsData[currentIndex].quote}&rdquo;
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-200">
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    {testimonialsData[currentIndex].clientRolePlaceholder}
                  </h4>
                  <p className="text-xs text-orange-600 font-medium mt-0.5">
                    Industry: {testimonialsData[currentIndex].clientIndustry}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Project: {testimonialsData[currentIndex].projectCategory}
                  </p>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={prev}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors border border-slate-200"
                    aria-label="Previous Testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-xs text-slate-500 font-mono px-2">
                    {currentIndex + 1} / {testimonialsData.length}
                  </span>
                  <button
                    onClick={next}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors border border-slate-200"
                    aria-label="Next Testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
