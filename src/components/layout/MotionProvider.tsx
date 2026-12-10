"use client";

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import React from "react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "left" }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-[var(--accent)] pointer-events-none"
      />
      {children}
    </MotionConfig>
  );
}
