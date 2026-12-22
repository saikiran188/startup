'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '@/lib/data/projects';
import { AnimatedMouseMascot, MascotState } from '@/components/projects/AnimatedMouseMascot';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Presentation,
  LayoutGrid,
  Sparkles,
} from 'lucide-react';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'presentation' | 'grid'>('presentation');
  const [mascotState, setMascotState] = useState<MascotState>('walking');
  const [entranceKey, setEntranceKey] = useState<number>(0);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'marketing', label: 'Digital Marketing' },
    { id: 'software', label: 'Software Development' },
    { id: 'ai', label: 'AI Projects' },
    { id: 'creative', label: 'Creative Production' },
  ];

  const projectVisuals: Record<string, string> = {
    web: '/images/web-software-visual.svg',
    marketing: '/images/digital-marketing-visual.svg',
    software: '/images/freelance-mvp-visual.svg',
    ai: '/images/ai-automation-visual.svg',
    creative: '/images/creative-video-visual.svg',
  };

  const filtered =
    activeCategory === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  const activeProject = filtered[currentSlide] || filtered[0];

  // Trigger walking -> waving -> presenting sequence on mount or replay
  useEffect(() => {
    setMascotState('walking');
    const waveTimer = setTimeout(() => {
      setMascotState('waving');
    }, 1350);
    const presentTimer = setTimeout(() => {
      setMascotState('presenting');
    }, 3550);

    return () => {
      clearTimeout(waveTimer);
      clearTimeout(presentTimer);
    };
  }, [entranceKey]);

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setCurrentSlide(0);
    setMascotState('presenting');
  };

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % filtered.length);
    setMascotState('presenting');
  }, [filtered.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? filtered.length - 1 : prev - 1));
    setMascotState('presenting');
  }, [filtered.length]);

  useEffect(() => {
    if (viewMode !== 'presentation') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, nextSlide, prevSlide]);

  const getMascotSpeech = () => {
    if (mascotState === 'walking') {
      return {
        title: 'Arriving on Stage...',
        text: 'Step right up! Walking onto the DG Showcase stage to present our flagship client solutions.',
      };
    }
    if (mascotState === 'waving') {
      return {
        title: 'Welcome to DG Projects!',
        text: 'Hello there! I am your DG Presenter. Use the arrows or slide buttons below and let me guide you through our work!',
      };
    }
    return {
      title: `Slide 0${currentSlide + 1} of 0${filtered.length} • ${activeProject.categoryLabel}`,
      text: `Let's look at "${activeProject.title}" for ${activeProject.clientIndustry} — ${activeProject.overview}`,
    };
  };

  const speech = getMascotSpeech();

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Header & Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Project Showcase
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Our Projects &amp; Digital Solutions
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Guided project presentations highlighting technical challenges, engineered architectures, and delivery outcomes.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            {viewMode === 'presentation' && (
              <button
                onClick={() => setEntranceKey((k) => k + 1)}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 shadow-sm flex items-center gap-1.5 transition-colors"
                title="Replay Mouse Entrance Animation"
              >
                <RotateCcw className="w-3.5 h-3.5 text-orange-600" />
                <span>Replay Intro</span>
              </button>
            )}

            <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
              <button
                onClick={() => setViewMode('presentation')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  viewMode === 'presentation'
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Presentation className="w-3.5 h-3.5" />
                <span>Presentation</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  viewMode === 'grid'
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>All Cards</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25'
                  : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* VIEW MODE 1: Interactive Mouse Presentation Stage */}
        {viewMode === 'presentation' && activeProject && (
          <div className="space-y-6">
            {/* Animated Mouse Mascot Stage Header */}
            <div className="rounded-3xl bg-gradient-to-r from-orange-50/90 via-amber-50/40 to-indigo-50/70 border border-orange-200/80 p-5 sm:p-7 shadow-sm overflow-hidden">
              <AnimatedMouseMascot
                key={entranceKey}
                state={mascotState}
                speechTitle={speech.title}
                speechText={speech.text}
                slideKey={`${mascotState}-${activeProject.id}`}
              />
            </div>

            {/* Active Project Presentation Slide */}
            <div className="perspective-1200">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, x: 40, rotateY: -4 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -40, rotateY: 4 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xl space-y-6"
                >
                  {/* Slide Header */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pb-5 border-b border-slate-200">
                    <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-orange-50 text-orange-700 border border-orange-200">
                            {activeProject.categoryLabel}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">
                            Sector: {activeProject.clientIndustry}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400">
                            &bull; Slide 0{currentSlide + 1} / 0{filtered.length}
                          </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                          {activeProject.title}
                        </h2>
                      </div>

                      <div>
                        <Link
                          href={`/request-quote?service=${encodeURIComponent(activeProject.categoryLabel)}`}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold rounded-xl shadow-md shadow-orange-600/20 transition-all"
                        >
                          <span>Build Similar Project</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 h-44">
                      <img
                        src={projectVisuals[activeProject.category] || '/images/projects-showcase.jpg'}
                        alt={activeProject.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Challenge & Solution */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-2">
                      <span className="text-xs uppercase tracking-wider font-bold text-rose-700 block">
                        The Business Challenge
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {activeProject.challenge}
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                      <span className="text-xs uppercase tracking-wider font-bold text-emerald-700 block">
                        Our Engineered Solution
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {activeProject.solution}
                      </p>
                    </div>
                  </div>

                  {/* Features & Deliverables */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
                        Key Features Implemented
                      </span>
                      <div className="space-y-2">
                        {activeProject.features.map((feat, fI) => (
                          <div key={fI} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
                        Final Deliverables
                      </span>
                      <div className="space-y-2">
                        {activeProject.deliverables.map((del, dI) => (
                          <div key={dI} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                            <span>{del}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-slate-500 font-semibold mr-1">Technologies:</span>
                    {activeProject.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Presentation Slide Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={prevSlide}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 shadow-sm text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 text-orange-600" />
                  <span>Previous Slide</span>
                </button>
                <button
                  onClick={nextSlide}
                  className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white shadow-md shadow-orange-600/20 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <span>Next Slide</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Slide Selector Pills */}
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {filtered.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setCurrentSlide(idx);
                      setMascotState('presenting');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      currentSlide === idx
                        ? 'bg-orange-600 text-white shadow-sm'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-orange-300'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIEW MODE 2: Complete Grid / Case Study List */}
        {viewMode === 'grid' && (
          <div className="space-y-12">
            {filtered.map((project) => (
              <div
                key={project.id}
                id={project.slug}
                className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 shadow-sm space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-orange-50 text-orange-700 border border-orange-200">
                        {project.categoryLabel}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        Sector: {project.clientIndustry}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                      {project.title}
                    </h2>
                  </div>

                  <Link
                    href={`/request-quote?service=${encodeURIComponent(project.categoryLabel)}`}
                    className="shrink-0 px-4 py-2 bg-slate-50 hover:bg-orange-600 hover:text-white text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 transition-colors"
                  >
                    Build Similar Project
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-2xl bg-rose-50/50 border border-rose-200 space-y-2">
                    <span className="text-xs uppercase tracking-wider font-semibold text-rose-700 block">
                      The Business Challenge
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-2">
                    <span className="text-xs uppercase tracking-wider font-semibold text-emerald-700 block">
                      Our Engineered Solution
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                      Key Features Implemented:
                    </span>
                    <div className="space-y-1.5">
                      {project.features.map((feat, fI) => (
                        <div key={fI} className="flex items-center gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                      Final Deliverables:
                    </span>
                    <div className="space-y-1.5">
                      {project.deliverables.map((del, dI) => (
                        <div key={dI} className="flex items-center gap-2 text-xs text-slate-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-500 font-medium mr-2">Technologies Used:</span>
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded text-xs font-mono bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="text-center p-8 rounded-3xl bg-slate-50 border border-slate-200 max-w-2xl mx-auto space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Have a unique project requirement?</h3>
          <p className="text-xs text-slate-600">
            We adapt to your specific tech stack, architecture, and timeline constraints.
          </p>
          <Link
            href="/request-quote"
            className="inline-flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-orange-600/25 transition-colors"
          >
            <span>Request a Custom Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
