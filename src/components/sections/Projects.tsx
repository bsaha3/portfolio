"use client";

import { motion } from "framer-motion";
import { Building2, Network } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, type ProjectShowcase } from "@/lib/data";

function ProjectCard({
  project,
  index,
}: {
  project: ProjectShowcase;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-accent/30 transition-all duration-300"
    >
      <div className="h-1 w-full bg-gradient-to-r from-accent to-accent-bright" />

      <div className="p-6 md:p-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted mb-3">
          <Building2 size={13} className="text-accent" />
          {project.company}
        </div>
        <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-5">
          {project.title}
        </h3>

        <div className="space-y-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-accent mb-1">
              Problem
            </p>
            <p className="text-sm text-muted leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-accent mb-1">
              Solution
            </p>
            <p className="text-sm text-muted leading-relaxed">
              {project.solution}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background p-4">
            <p className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent mb-1.5">
              <Network size={13} />
              Architecture
            </p>
            <p className="text-sm text-muted leading-relaxed">
              {project.architecture}
            </p>
          </div>
        </div>

        {project.metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-3 mt-6">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-border bg-background px-4 py-3"
              >
                <div className="text-base md:text-lg font-bold accent-text">
                  {metric.value}
                </div>
                <div className="text-xs text-muted mt-0.5">{metric.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 mt-6">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded text-xs font-mono bg-accent-soft border border-accent/20 text-accent"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Featured Work"
          title="Selected Projects"
          subtitle="Enterprise platforms framed by the problem they solved, the architecture behind them, and the measurable impact they delivered."
        />
        <div className="grid lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
