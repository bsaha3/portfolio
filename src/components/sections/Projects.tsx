"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/data";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group relative rounded-2xl border border-border bg-card overflow-hidden
        hover:border-accent/30 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5"
    >
      <div
        className={`h-1.5 bg-gradient-to-r ${project.gradient}`}
      />

      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm font-medium text-accent mb-1">
              {project.company}
            </p>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight group-hover:text-accent transition-colors">
              {project.title}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-card-hover flex items-center justify-center
            group-hover:bg-accent/10 group-hover:text-accent transition-all duration-300
            group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight size={18} />
          </div>
        </div>

        <p className="text-muted text-sm leading-relaxed mb-6">
          {project.longDescription}
        </p>

        {project.metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-3 mb-6">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="px-3 py-2.5 rounded-xl bg-background border border-border"
              >
                <div className="text-base font-bold gradient-text">
                  {metric.value}
                </div>
                <div className="text-xs text-muted mt-0.5">{metric.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-background border border-border text-muted
                group-hover:border-accent/20 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Featured Projects"
          subtitle="Highlights from my work across enterprise platforms and AI systems"
        />
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <div className="md:col-span-2">
            <ProjectCard project={projects[0]} index={0} />
          </div>
          {projects.slice(1).map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
