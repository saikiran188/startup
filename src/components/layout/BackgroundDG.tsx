'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const BackgroundDG = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center select-none bg-white"
    >
      {/* Subtle Warm Copper + Cool Indigo Ambient Aura on White */}
      <div className="absolute top-[-10%] left-[15%] w-[600px] h-[600px] rounded-full bg-orange-500/[0.06] blur-[140px]" />
      <div className="absolute bottom-[-10%] right-[10%] w-[600px] h-[600px] rounded-full bg-indigo-500/[0.06] blur-[140px]" />

      {/* 3D Perspective Stage */}
      <div
        style={{ perspective: 1200 }}
        className="relative flex items-center justify-center w-[420px] h-[420px] sm:w-[580px] sm:h-[580px]"
      >
        {/* Outer 3D Orbital Ring 1 */}
        <motion.div
          animate={{
            rotateX: [65, 72, 65],
            rotateY: [-15, 15, -15],
            rotateZ: [0, 360],
          }}
          transition={{
            rotateZ: { duration: 28, repeat: Infinity, ease: 'linear' },
            rotateX: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
            rotateY: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute inset-4 rounded-full border border-orange-500/[0.18] border-dashed"
        />

        {/* Outer 3D Orbital Ring 2 */}
        <motion.div
          animate={{
            rotateX: [-60, -68, -60],
            rotateY: [18, -18, 18],
            rotateZ: [360, 0],
          }}
          transition={{
            rotateZ: { duration: 36, repeat: Infinity, ease: 'linear' },
            rotateX: { duration: 14, repeat: Infinity, ease: 'easeInOut' },
            rotateY: { duration: 11, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute inset-12 rounded-full border border-indigo-500/[0.14]"
        />

        {/* 3D Floating & Rotating DG Monogram Emblem */}
        <motion.div
          animate={{
            rotateY: [-14, 14, -14],
            rotateX: [8, -8, 8],
            y: [-14, 14, -14],
            scale: [0.97, 1.03, 0.97],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative flex flex-col items-center justify-center"
        >
          {/* Crisp 3D DG Monogram */}
          <div className="relative flex items-center justify-center opacity-[0.08]">
            <span className="text-[11rem] sm:text-[15rem] font-black tracking-tighter leading-none bg-gradient-to-br from-orange-600 via-amber-600 to-indigo-700 bg-clip-text text-transparent drop-shadow-sm">
              DG
            </span>
          </div>

          {/* Subtle 3D Monogram Watermark Depth Layer */}
          <motion.div
            animate={{ opacity: [0.06, 0.14, 0.06] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transform: 'translateZ(30px)' }}
            className="mt-1 text-center"
          >
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.45em] uppercase text-orange-600/70">
              Digital Growth
            </span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
