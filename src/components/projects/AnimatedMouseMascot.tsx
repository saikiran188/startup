'use client';

import React from 'react';
import { motion } from 'framer-motion';

export type MascotState = 'walking' | 'waving' | 'presenting';

interface AnimatedMouseMascotProps {
  state: MascotState;
  speechTitle?: string;
  speechText: string;
  slideKey?: string | number;
}

export const AnimatedMouseMascot: React.FC<AnimatedMouseMascotProps> = ({
  state,
  speechTitle = 'DG Presenter',
  speechText,
  slideKey,
}) => {
  const isWalking = state === 'walking';
  const isWaving = state === 'waving';

  return (
    <div className="flex flex-col lg:flex-row items-center lg:items-end gap-5">
      {/* Full-body Animated Mouse Character */}
      <motion.div
        initial={{ x: -240, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative shrink-0"
      >
        <motion.div
          animate={
            isWalking
              ? { y: [0, -7, 0, -7, 0] }
              : { y: [0, -4, 0] }
          }
          transition={{
            duration: isWalking ? 0.65 : 2.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-40 h-48 sm:w-44 sm:h-52 relative"
        >
          {/* Ground Shadow */}
          <motion.div
            animate={
              isWalking
                ? { scaleX: [0.85, 1.05, 0.85] }
                : { scaleX: [0.95, 1.02, 0.95] }
            }
            transition={{ duration: isWalking ? 0.65 : 2.8, repeat: Infinity }}
            className="absolute bottom-1 left-1/2 -translate-x-1/2 w-24 h-3.5 rounded-full bg-slate-900/15 blur-[2px]"
          />

          <svg
            viewBox="0 0 180 220"
            className="w-full h-full drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Animated DG Mouse Presenter"
          >
            {/* Tail */}
            <motion.path
              d="M58 152 C32 150, 22 132, 30 118"
              stroke="#0f172a"
              strokeWidth="4.5"
              strokeLinecap="round"
              animate={{ d: ['M58 152 C32 150, 22 132, 30 118', 'M58 152 C30 156, 20 138, 32 124', 'M58 152 C32 150, 22 132, 30 118'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Back Arm (Left Arm) */}
            <motion.g
              style={{ originX: '64px', originY: '112px' }}
              animate={
                isWalking
                  ? { rotate: [-28, 28, -28] }
                  : { rotate: [0, -6, 0] }
              }
              transition={{
                duration: isWalking ? 0.65 : 2.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <path
                d="M64 112 C48 126, 44 140, 46 150"
                stroke="#0f172a"
                strokeWidth="9"
                strokeLinecap="round"
              />
              {/* Left White Glove */}
              <ellipse cx="46" cy="154" rx="11" ry="9" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
            </motion.g>

            {/* Left Leg */}
            <motion.g
              style={{ originX: '76px', originY: '158px' }}
              animate={
                isWalking
                  ? { rotate: [26, -26, 26] }
                  : { rotate: 0 }
              }
              transition={{
                duration: 0.65,
                repeat: isWalking ? Infinity : 0,
                ease: 'easeInOut',
              }}
            >
              <path d="M76 158 L70 192" stroke="#0f172a" strokeWidth="10" strokeLinecap="round" />
              {/* Left Shoe */}
              <ellipse cx="64" cy="197" rx="16" ry="9" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.5" />
            </motion.g>

            {/* Right Leg */}
            <motion.g
              style={{ originX: '104px', originY: '158px' }}
              animate={
                isWalking
                  ? { rotate: [-26, 26, -26] }
                  : { rotate: 0 }
              }
              transition={{
                duration: 0.65,
                repeat: isWalking ? Infinity : 0,
                ease: 'easeInOut',
              }}
            >
              <path d="M104 158 L110 192" stroke="#0f172a" strokeWidth="10" strokeLinecap="round" />
              {/* Right Shoe */}
              <ellipse cx="116" cy="197" rx="16" ry="9" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.5" />
            </motion.g>

            {/* Torso */}
            <ellipse cx="90" cy="132" rx="28" ry="30" fill="#0f172a" />

            {/* Signature Orange/Red Shorts with White Buttons */}
            <path
              d="M62 136 C62 158, 72 166, 90 166 C108 166, 118 158, 118 136 Z"
              fill="#ea580c"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
            <ellipse cx="80" cy="148" rx="4.5" ry="6" fill="#ffffff" />
            <ellipse cx="100" cy="148" rx="4.5" ry="6" fill="#ffffff" />

            {/* White Collar / Bowtie */}
            <polygon points="90,106 78,99 78,113" fill="#f97316" stroke="#0f172a" strokeWidth="1.5" />
            <polygon points="90,106 102,99 102,113" fill="#f97316" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="90" cy="106" r="4" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />

            {/* Head Group */}
            <motion.g
              animate={
                isWaving
                  ? { rotate: [-2, 3, -2] }
                  : { rotate: [0, 1.5, 0] }
              }
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '90px', originY: '95px' }}
            >
              {/* Round Ears */}
              <circle cx="55" cy="34" r="22" fill="#0f172a" />
              <circle cx="55" cy="34" r="13" fill="#fed7aa" />
              <circle cx="125" cy="34" r="22" fill="#0f172a" />
              <circle cx="125" cy="34" r="13" fill="#fed7aa" />

              {/* Head */}
              <circle cx="90" cy="68" r="34" fill="#0f172a" />

              {/* Face Mask */}
              <ellipse cx="79" cy="63" rx="12" ry="16" fill="#fff7ed" />
              <ellipse cx="101" cy="63" rx="12" ry="16" fill="#fff7ed" />
              <ellipse cx="90" cy="79" rx="24" ry="18" fill="#fff7ed" />

              {/* Eyes */}
              <ellipse cx="81" cy="63" rx="4.2" ry="6.8" fill="#0f172a" />
              <circle cx="82.5" cy="60.5" r="1.6" fill="#ffffff" />
              <ellipse cx="99" cy="63" rx="4.2" ry="6.8" fill="#0f172a" />
              <circle cx="100.5" cy="60.5" r="1.6" fill="#ffffff" />

              {/* Nose */}
              <ellipse cx="90" cy="74" rx="6.5" ry="4.5" fill="#0f172a" />
              <ellipse cx="88.5" cy="72.5" rx="2" ry="1.1" fill="#ffffff" opacity="0.65" />

              {/* Smile */}
              <path
                d="M77 81 C83 90, 97 90, 103 81"
                stroke="#0f172a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path d="M84 86 C87 90, 93 90, 96 86" fill="#ea580c" />
            </motion.g>

            {/* Front Arm (Right Arm — Waving, Walking, or Presenting/Pointing) */}
            <motion.g
              style={{ originX: '114px', originY: '112px' }}
              animate={
                isWalking
                  ? { rotate: [28, -28, 28] }
                  : isWaving
                  ? { rotate: [-52, -78, -48, -76, -52] }
                  : { rotate: [-14, -22, -14] }
              }
              transition={{
                duration: isWalking ? 0.65 : isWaving ? 1.1 : 1.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <path
                d="M114 112 C132 106, 144 96, 152 84"
                stroke="#0f172a"
                strokeWidth="9"
                strokeLinecap="round"
              />
              {/* Right White Glove */}
              <g transform="translate(152, 80)">
                <ellipse cx="0" cy="0" rx="11" ry="9" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
                {/* Pointing / Waving Fingers */}
                <path
                  d="M6 -5 L15 -10 M8 0 L17 -1 M6 5 L14 6"
                  stroke="#0f172a"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>
            </motion.g>
          </svg>
        </motion.div>
      </motion.div>

      {/* Presenter Speech Bubble */}
      <motion.div
        key={slideKey ?? state}
        initial={{ opacity: 0, x: -12, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex-1 bg-white border border-orange-200 rounded-2xl p-4 sm:p-5 shadow-md"
      >
        {/* Speech Tail on desktop */}
        <div className="hidden lg:block absolute -left-2.5 bottom-6 w-4 h-4 bg-white border-l border-b border-orange-200 rotate-45" />

        <div className="flex items-center gap-2 mb-1.5">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-orange-600">
            {speechTitle}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
          {speechText}
        </p>
      </motion.div>
    </div>
  );
};
