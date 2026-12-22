'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '@/lib/data/projects';
import { ArrowRight } from 'lucide-react';
import { Tilt3DCard } from '../ui/Tilt3DCard';
import { Reveal3D } from '../ui/MotionPrimitives';
import { MousePresenter } from '../ui/MousePresenter';

export const FeaturedProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'marketing', label: 'Digital Marketing' },
    { id: 'software', label: 'Software Development' },
    { id: 'ai', label: 'AI Projects' },
    { id: 'creative', label: 'Creative Production' }
  ];

  const projectVisuals: Record<string, string> = {
    web: '/images/web-software-visual.svg',
    marketing: '/images/digital-marketing-visual.svg',
    software: '/images/freelance-mvp-visual.svg',
    ai: '/images/ai-automation-visual.svg',
    creative: '/images/creative-video-visual.svg',
  };

  const filteredProjects =
    activeCategory === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section className="py-24 relative bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal3D className="text-center max-w-3xl mx-auto mb-12">
          <MousePresenter
            label="DG Guide • Portfolio Showcase"
            message="Filter by category and hover any project card to see the tech stack & solution!"
          />
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Portfolio Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Featured Projects &amp; Technical Solutions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Explore realistic project case demonstrations spanning custom web architectures, cloud SaaS systems, AI integrations, and performance marketing engines.
          </p>
        </Reveal3D>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25 border border-orange-500'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid with 3D Animated Filtering */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.92, rotateX: 8 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateX: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <Tilt3DCard
                  glareColor="rgba(234, 88, 12, 0.1)"
                  className="rounded-2xl glass-card overflow-hidden flex flex-col justify-between"
                  hoverInfo={{
                    badge: project.categoryLabel,
                    title: project.title,
                    description: project.solution,
                    highlights: project.technologies.slice(0, 3),
                    hint: 'Click "View Project Details" for full case study →'
                  }}
                >
                  <div style={{ transform: 'translateZ(15px)' }} className="flex-1 flex flex-col justify-between h-full">
                    {/* Visual Thumbnail Area */}
                    <div className="relative h-48 overflow-hidden border-b border-slate-200 bg-slate-900">
                      <img
                        src={projectVisuals[project.category] || '/images/projects-showcase.jpg'}
                        alt={project.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/20" />
                      <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-orange-600/90 text-white shadow-sm">
                            {project.categoryLabel}
                          </span>
                          <span className="text-[11px] text-white font-medium bg-slate-900/70 px-2.5 py-0.5 rounded-full backdrop-blur-sm">
                            {project.clientIndustry}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-lg font-bold text-white line-clamp-2 drop-shadow-sm">
                            {project.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {project.overview}
                        </p>

                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1 text-[11px]">
                          <div className="text-slate-600">
                            <strong className="text-slate-900">Challenge:</strong> {project.challenge}
                          </div>
                          <div className="text-orange-700 pt-1">
                            <strong className="text-slate-900">Solution:</strong> {project.solution}
                          </div>
                        </div>

                        {/* Tech stack badges */}
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {project.technologies.map((t, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 text-slate-700 border border-slate-200"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Card Action */}
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                        <Link
                          href={`/projects#${project.slug}`}
                          className="text-xs font-semibold text-orange-600 hover:text-slate-900 flex items-center gap-1 group/btn"
                        >
                          <span>View Project Details</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>

                        <Link
                          href="/request-quote"
                          className="text-xs text-slate-500 hover:text-slate-900 font-medium"
                        >
                          Build Similar
                        </Link>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <Reveal3D delay={0.15} className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-200 shadow-sm transition-colors"
          >
            Explore Complete Portfolio &amp; Case Studies <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal3D>

      </div>
    </section>
  );
};
