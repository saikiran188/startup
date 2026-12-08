import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { blogsData } from '@/lib/data/blogs';
import { ArrowLeft, Clock, Calendar, User, ArrowRight, Share2 } from 'lucide-react';
import { companyConfig } from '@/lib/data/company';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return blogsData.map((b) => ({
    slug: b.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogsData.find((b) => b.slug === params.slug);
  if (!post) {
    return { title: 'Post Not Found' };
  }
  return {
    title: `${post.title} | ${companyConfig.companyName} Blog`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = blogsData.find((b) => b.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </Link>

        {/* Post Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full font-semibold bg-orange-50 text-orange-700 border border-orange-200">
              {post.category}
            </span>
            <div className="flex items-center gap-1 text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readTime}</span>
            </div>
            <div className="flex items-center gap-1 text-slate-500">
              <Calendar className="w-3.5 h-3.5" />
              <span>{post.date}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-3 pt-2 text-xs text-slate-600">
            <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center font-bold">
              {post.author[0]}
            </div>
            <div>
              <p className="font-semibold text-slate-900">{post.author}</p>
              <p className="text-[11px] text-slate-500">{post.authorRole}</p>
            </div>
          </div>
        </div>

        {/* Post Body */}
        <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 shadow-sm max-w-none">
          <div className="whitespace-pre-line text-slate-700 leading-relaxed text-sm sm:text-base">
            {post.content}
          </div>

          <div className="pt-8 mt-8 border-t border-slate-200 flex flex-wrap gap-2">
            {post.tags.map((t, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 text-slate-600 border border-slate-200"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* Conversion Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-orange-50 to-indigo-50 border border-orange-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Need expert guidance for your tech roadmap?</h3>
            <p className="text-xs text-slate-600 mt-1">
              Talk directly with our solutions architects and growth strategists.
            </p>
          </div>
          <Link
            href="/consultation"
            className="shrink-0 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs shadow-lg shadow-orange-600/25 transition-colors"
          >
            Book Free Consultation
          </Link>
        </div>

      </div>
    </div>
  );
}
