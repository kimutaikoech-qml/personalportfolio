"use client";

import { motion, useReducedMotion } from "framer-motion";

export function TextReveal({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.h1
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      {text}
    </motion.h1>
  );
}
