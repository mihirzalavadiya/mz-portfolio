'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';

// Makes every Framer Motion animation honor the OS "reduce motion" setting.
const MotionProvider = ({ children }: { children: React.ReactNode }) => {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
};

export default MotionProvider;
