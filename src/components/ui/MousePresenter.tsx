'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface MousePresenterProps {
  label?: string;
  message: string;
  align?: 'left' | 'right' | 'center';
  className?: string;
}

export const MousePresenter: React.FC<MousePresenterProps> = ({
  label = 'DG Guide',
  message,
  align = 'center',
  className = '',
}) => {
  const alignmentClasses =
    align === 'left'
      ? 'justify-start'
      : align === 'right'
      ? 'justify-end'
      : 'justify-center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center ${alignmentClasses} mb-8 ${className}`}
    >
      <div className="inline-flex items-center gap-3.5 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-orange-200/90 shadow-lg shadow-orange-950/5 hover:shadow-xl hover:border-orange-300 transition-all group">
        {/* Animated Cartoon Mouse Mascot */}
        <motion.div
          animate={{ y: [0, -4, 0], rotate: [0, -2, 2, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative shrink-0 w-14 h-14 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 100 100"
            className="w-14 h-14 drop-shadow-sm"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Left & Right Round Ears */}
            <circle cx="26" cy="26" r="17" fill="#1e293b" />
            <circle cx="26" cy="26" r="10" fill="#fed7aa" />
            <circle cx="74" cy="26" r="17" fill="#1e293b" />
            <circle cx="74" cy="26" r="10" fill="#fed7aa" />

            {/* Head Base */}
            <circle cx="50" cy="52" r="26" fill="#1e293b" />

            {/* Face Mask (Warm Peach/Cream) */}
            <ellipse cx="42" cy="48" rx="9" ry="12" fill="#fff7ed" />
            <ellipse cx="58" cy="48" rx="9" ry="12" fill="#fff7ed" />
            <ellipse cx="50" cy="60" rx="18" ry="14" fill="#fff7ed" />

            {/* Expressive Eyes */}
            <ellipse cx="43" cy="48" rx="3.2" ry="5" fill="#0f172a" />
            <circle cx="44.2" cy="46.2" r="1.2" fill="#ffffff" />
            <ellipse cx="57" cy="48" rx="3.2" ry="5" fill="#0f172a" />
            <circle cx="58.2" cy="46.2" r="1.2" fill="#ffffff" />

            {/* Cute Nose */}
            <ellipse cx="50" cy="56" rx="5" ry="3.5" fill="#0f172a" />
            <ellipse cx="49" cy="55" rx="1.5" ry="0.9" fill="#ffffff" opacity="0.6" />

            {/* Happy Smile */}
            <path
              d="M41 62 C45 68, 55 68, 59 62"
              stroke="#0f172a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M46 66 C48 69, 52 69, 54 66"
              fill="#ea580c"
            />

            {/* Orange DG Bowtie */}
            <polygon points="50,79 39,73 39,85" fill="#ea580c" />
            <polygon points="50,79 61,73 61,85" fill="#ea580c" />
            <circle cx="50" cy="79" r="3.5" fill="#f97316" stroke="#ffffff" strokeWidth="1.2" />

            {/* White Gloved Pointing Hand */}
            <motion.g
              animate={{ x: [0, 3, 0], rotate: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '80px', originY: '72px' }}
            >
              <path
                d="M72 72 C75 66, 82 65, 86 68 L94 64 C96 63, 98 65, 96 67 L88 73 C90 77, 86 82, 80 82 C75 82, 71 78, 72 72 Z"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <line x1="77" y1="71" x2="80" y2="75" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
            </motion.g>
          </svg>
        </motion.div>

        {/* Speech / Info Bubble */}
        <div className="text-left max-w-md">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600">
              {label}
            </span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
            {message}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
