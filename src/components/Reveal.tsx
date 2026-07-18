'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // milliseconds, matching the design's data-delay
}

// Scroll-triggered entrance: fade + rise, honoring reduced-motion via MotionConfig.
const Reveal = ({ children, className, delay = 0 }: RevealProps) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -5% 0px' }}
      transition={{
        duration: 0.75,
        delay: delay / 1000,
        ease: [0.2, 0.7, 0.2, 1],
      }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
