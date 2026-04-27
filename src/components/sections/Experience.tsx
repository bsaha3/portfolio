"use client";

import { motion } from "framer-motion";
import { Building2, Calendar } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience, type ExperienceItem } from "@/lib/data";

function TimelineItem({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  const [expandedProject, setExpandedProject] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 md:pl-12 pb-12 last:pb-0 group"
    >
      <div className="absolute left-0 top-0 bottom-0 w-px bg-border group-last:bg-gradient-to-b group-last:from-border group-last:to-transparent" />
      <div className="absolute left-0 top-1.5 w-2.5 h-2.5 -translate-x-[calc(50%-0.5px)] rounded-full border-2 border-accent bg-background" />

      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4">
        <h3 className="text-xl font-bold">{item.role}</h3>
        {item.type === "intern" && (
          <span className="inline-flex w-fit px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">
            Internship
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted mb-6">
        <span className="flex items-center gap-1.5">
          <Building2 size={14} />
          {item.company} — {item.location}
        </span>
        <span className="flex items-center gap-1.5">
          <Calendar size={14} />
          {item.period}
        </span>
      </div>

      <div className="space-y-4">
        {item.projects.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {item.projects.map((project, pIdx) => (
              <button
                key={project.name}
                onClick={() => setExpandedProject(pIdx)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  expandedProject === pIdx
                    ? "bg-accent/10 text-accent border border-accent/20"
                    : "bg-card text-muted border border-border hover:text-foreground"
                }`}
              >
                {project.name}
                {project.status && (
                  <span className="ml-1.5 text-xs opacity-60">
                    ({project.status})
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {item.projects.map((project, pIdx) => (
          <div
            key={project.name}
            className={`${
              item.projects.length > 1 && expandedProject !== pIdx
                ? "hidden"
                : ""
            }`}
          >
            {item.projects.length === 1 && (
              <h4 className="text-base font-semibold mb-2 text-foreground/80">
                {project.name}
              </h4>
            )}

            <p className="text-sm text-muted mb-4 leading-relaxed">
              {project.description}
            </p>

            <ul className="space-y-2 mb-4">
              {project.bullets.map((bullet, bIdx) => (
                <li
                  key={bIdx}
                  className="flex items-start gap-3 text-sm text-muted"
                >
                  <span className="mt-2 w-1 h-1 rounded-full bg-accent shrink-0" />
                  {bullet}
                </li>
              ))}
            </ul>

            {project.achievements && project.achievements.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {project.achievements.map((achievement) => (
                  <span
                    key={achievement}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20"
                  >
                    {achievement}
                  </span>
                ))}
              </div>
            )}

            {project.tech && (
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-xs font-mono bg-card border border-border text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Experience"
          subtitle="A decade of building at scale — from enterprise platforms to AI systems"
        />
        <div className="max-w-3xl">
          {experience.map((item, index) => (
            <TimelineItem key={item.period} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
