"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

type FramerMotionProps = {
  children: React.ReactNode;
  className?: string;
  y?: number;
  x?: number;
  delay?: number;
  duration?: number;
  scale?: number;
};

function FramerWrapper({
  children,
  delay = 0.25,
  y = 15,
  x = 0,
  duration = 0.20,
  scale = 0,
  className,
}: FramerMotionProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{
          opacity: 0,
          y: y,
          x: x,
          scale: scale === 0 ? 1 : scale, // Only scale if > 0
        }}
        animate={{
          opacity: 1,
          y: 0,
          x: 0,
          scale: scale === 0 ? 1 : scale, // Use default scale if not provided
        }}
        exit={{ opacity: 0, y: 15 }}
        transition={{ delay: delay, duration: duration }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export default FramerWrapper;
