"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, ArrowRight } from "lucide-react";
import { TypeWriter } from "@/components/ui/TypeWriter";
import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { personalInfo, metrics } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <BackgroundGrid />

      <div className="max-w-6xl mx-auto px-6 py-32 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-border bg-card/60 glass text-sm text-muted mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.18em]">
              {personalInfo.currentRole} · {personalInfo.currentCompany}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
            <span className="block">{personalInfo.name}</span>
            <span className="mt-2 block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-muted">
              <TypeWriter phrases={personalInfo.typewriterPhrases} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 text-lg md:text-xl text-muted max-w-2xl leading-relaxed"
          >
            {personalInfo.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl
                bg-accent text-white font-medium shadow-lg shadow-accent/25
                hover:shadow-accent/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              View My Work
              <ArrowRight
                size={16}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </a>
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl
                border border-border bg-card/60 glass font-medium
                hover:bg-card-hover transition-all duration-300 hover:-translate-y-0.5"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl
                border border-border bg-card/60 glass font-medium
                hover:bg-card-hover transition-all duration-300 hover:-translate-y-0.5"
            >
              <LinkedInIcon size={16} />
              LinkedIn
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-border bg-border"
          >
            {metrics.map((metric) => (
              <div key={metric.label} className="bg-card px-5 py-5">
                <div className="text-2xl md:text-3xl font-extrabold tracking-tight accent-text">
                  {metric.value}
                  {metric.suffix}
                </div>
                <div className="mt-1 text-xs md:text-sm text-muted">
                  {metric.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={20} className="text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
