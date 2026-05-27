"use client";

import { motion } from "framer-motion";
import type { ComponentPropsWithoutRef } from "react";

type MotionRevealProps = ComponentPropsWithoutRef<typeof motion.div>;

export function MotionReveal({ children, ...props }: MotionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      viewport={{ once: true, margin: "-80px" }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
