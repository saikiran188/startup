'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Reveal3DProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const Reveal3D: React.FC<Reveal3DProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, rotateX: 10, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const Floating3DBadge: React.FC<{
  children: React.ReactNode;
  className?: string;
  duration?: number;
  yOffset?: number;
}> = ({ children, className = '', duration = 5, yOffset = 10 }) => {
  return (
    <motion.div
      animate={{
        y: [-yOffset / 2, yOffset / 2, -yOffset / 2],
        rotateZ: [-0.8, 0.8, -0.8],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
