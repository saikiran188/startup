'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';

export interface CardHoverInfo {
  badge?: string;
  title: string;
  description: string;
  highlights?: string[];
  hint?: string;
}

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareColor?: string;
  hoverInfo?: CardHoverInfo;
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  maxTilt = 8,
  glareColor = 'rgba(234, 88, 12, 0.14)',
  hoverInfo,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // Viewport coordinates for the floating mouse-following info card
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 220, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const smoothCursorX = useSpring(cursorX, { damping: 28, stiffness: 320, mass: 0.4 });
  const smoothCursorY = useSpring(cursorY, { damping: 28, stiffness: 320, mass: 0.4 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const updateCursorPosition = (clientX: number, clientY: number) => {
    const cardWidth = 288; // w-72
    const cardHeight = 270;
    const offset = 18;

    const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

    const posX =
      clientX + offset + cardWidth > vw - 16
        ? clientX - cardWidth - offset
        : clientX + offset;

    const posY =
      clientY + offset + cardHeight > vh - 16
        ? Math.max(16, clientY - cardHeight - offset)
        : clientY + offset;

    cursorX.set(posX);
    cursorY.set(posY);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);

    if (hoverInfo) {
      updateCursorPosition(e.clientX, e.clientY);
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    if (hoverInfo) {
      updateCursorPosition(e.clientX, e.clientY);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.015 }}
        transition={{ duration: 0.2 }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {/* Dynamic 3D Specular Spotlight */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300 z-10"
          style={{
            opacity: isHovered ? 1 : 0,
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(450px circle at ${x} ${y}, ${glareColor}, transparent 60%)`
            ),
          }}
        />
        {children}
      </motion.div>

      {/* Mouse-Following Floating Card of Information */}
      <AnimatePresence>
        {isHovered && hoverInfo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            style={{
              left: smoothCursorX,
              top: smoothCursorY,
            }}
            className="hidden md:block fixed z-[100] pointer-events-none w-72 rounded-2xl bg-white/95 backdrop-blur-xl border border-orange-200/90 shadow-2xl shadow-slate-900/15 p-4 text-left"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              {hoverInfo.badge && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-orange-50 text-orange-700 border border-orange-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                  {hoverInfo.badge}
                </span>
              )}
              <span className="text-[10px] font-mono font-semibold text-slate-400">DG INFO</span>
            </div>

            <h4 className="text-sm font-bold text-slate-900 leading-snug mb-1">
              {hoverInfo.title}
            </h4>
            <p className="text-[11px] text-slate-600 leading-relaxed mb-2.5">
              {hoverInfo.description}
            </p>

            {hoverInfo.highlights && hoverInfo.highlights.length > 0 && (
              <div className="space-y-1 pt-2 border-t border-slate-100">
                {hoverInfo.highlights.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            )}

            {hoverInfo.hint && (
              <div className="mt-2.5 pt-2 border-t border-slate-100 text-[10px] font-semibold text-orange-600">
                {hoverInfo.hint}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
