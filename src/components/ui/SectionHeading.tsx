"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="mb-16 md:mb-20"
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
        {title}
        <span className="gradient-text">.</span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-muted max-w-2xl">{subtitle}</p>
      )}
    </motion.div>
  );
}
