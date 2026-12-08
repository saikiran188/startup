import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { blogsData } from '@/lib/data/blogs';
import { ArrowRight, Calendar, Clock, Sparkles } from 'lucide-react';
import { companyConfig } from '@/lib/data/company';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';

export const metadata: Metadata = {
  title: `Blog & Digital Insights | ${companyConfig.companyName}`,
  description: 'Articles, architectural frameworks, and digital marketing strategies from our engineering and marketing experts.',
};

export default function BlogListPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Insights &amp; Knowledge
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Articles &amp; Strategic Perspectives
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Practical breakdowns on software architecture, Next.js optimization, intent-focused SEO frameworks, and AI-driven process automation.
          </p>
        </div>

        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogsData.map((post) => (
            <Tilt3DCard
              key={post.id}
              maxTilt={5}
              className="rounded-3xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-orange-300 transition-all duration-300 shadow-sm hover:shadow-md group"
              hoverInfo={{
                badge: post.category,
                title: post.title,
                description: post.excerpt,
                highlights: [`Author: ${post.author}`, `Read Time: ${post.readTime}`],
                hint: 'Click "Read Article" to view full insights →'
              }}
            >
              <div className="p-7 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-orange-50 text-orange-700 border border-orange-200">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-[11px]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h2 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-2">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-1 pt-2">
                  {post.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 text-slate-600"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-7 pt-4 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-900">{post.author}</p>
                  <p className="text-[10px] text-slate-500">{post.date}</p>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-semibold text-orange-600 hover:text-orange-800 flex items-center gap-1 group/btn"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Tilt3DCard>
          ))}
        </div>

      </div>
    </div>
  );
}
