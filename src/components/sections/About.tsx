"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Mail, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { personalInfo, metrics } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="About Me"
          subtitle="Building intelligent systems that scale"
        />

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 rounded-2xl opacity-75 blur-sm animate-pulse-glow" />
              <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden border-2 border-border">
                <Image
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 space-y-6"
          >
            <p className="text-lg leading-relaxed text-muted">
              I&apos;m a{" "}
              <span className="text-foreground font-medium">
                Senior Full Stack Engineer
              </span>{" "}
              based in Austin, TX with a passion for building platforms at the
              intersection of{" "}
              <span className="text-foreground font-medium">
                web engineering and AI
              </span>
              . My career arc spans from enterprise MERN stack applications to
              modernizing large-scale e-commerce platforms, and now to
              architecting AI agent management systems at Dell Technologies.
            </p>
            <p className="text-lg leading-relaxed text-muted">
              I hold a{" "}
              <span className="text-foreground font-medium">
                Master&apos;s in Computer Science from UT Austin
              </span>{" "}
              and am an{" "}
              <span className="text-foreground font-medium">
                AWS Certified Developer
              </span>
              . I thrive on turning complex technical challenges into elegant,
              user-friendly products — whether that means designing RAG pipelines,
              orchestrating multi-agent systems, or crafting pixel-perfect React
              interfaces.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 text-sm text-muted">
                <MapPin size={16} className="text-accent" />
                {personalInfo.location}
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
              >
                <Mail size={16} className="text-accent" />
                {personalInfo.email}
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
              >
                <ExternalLink size={16} className="text-accent" />
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 rounded-2xl border border-border bg-card/50"
        >
          {metrics.map((metric) => (
            <AnimatedCounter
              key={metric.label}
              value={metric.value}
              suffix={metric.suffix}
              label={metric.label}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
