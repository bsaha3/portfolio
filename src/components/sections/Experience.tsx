"use client";

import { motion } from "framer-motion";
import { Building2, Calendar, MapPin } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience, type ExperienceItem } from "@/lib/data";

function TimelineItem({ item, index }: { item: ExperienceItem; index: number }) {
  const [activeProject, setActiveProject] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative pl-8 md:pl-12 pb-12 last:pb-0 group"
    >
      <div className="absolute left-0 top-2 bottom-0 w-px bg-border group-last:bg-gradient-to-b group-last:from-border group-last:to-transparent" />
      <div
        className={`absolute left-0 top-1.5 w-3 h-3 -translate-x-[calc(50%-0.5px)] rounded-full border-2 ${
          item.current
            ? "border-accent bg-accent shadow-[0_0_0_4px_var(--accent-soft)]"
            : "border-accent bg-background"
        }`}
      />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-1.5">
        <h3 className="text-xl font-bold">{item.role}</h3>
        {item.current && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent-soft text-accent border border-accent/30">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Current
          </span>
        )}
        {item.type === "intern" && (
          <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">
            Internship
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted mb-6">
        <span className="flex items-center gap-1.5 font-medium text-foreground/80">
          <Building2 size={14} className="text-accent" />
          {item.company}
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin size={14} />
          {item.location}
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
                onClick={() => setActiveProject(pIdx)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeProject === pIdx
                    ? "bg-accent-soft text-accent border border-accent/30"
                    : "bg-card text-muted border border-border hover:text-foreground"
                }`}
              >
                {project.name}
              </button>
            ))}
          </div>
        )}

        {item.projects.map((project, pIdx) => (
          <div
            key={project.name}
            className={
              item.projects.length > 1 && activeProject !== pIdx ? "hidden" : ""
            }
          >
            <div className="rounded-xl border border-border bg-card p-5 md:p-6">
              <div className="flex items-center gap-2 mb-2">
                <h4 className="text-base font-semibold">{project.name}</h4>
                {project.status && (
                  <span className="text-xs font-mono uppercase tracking-wider text-accent">
                    {project.status}
                  </span>
                )}
              </div>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                {project.description}
              </p>

              <ul className="space-y-2 mb-4">
                {project.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-3 text-sm text-muted"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>

              {project.achievements && project.achievements.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.achievements.map((achievement) => (
                    <span
                      key={achievement}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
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
                      className="px-2 py-0.5 rounded text-xs font-mono bg-background border border-border text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Experience"
          subtitle="A decade building at scale — from enterprise e-commerce to AI platforms and digital twin engineering."
        />
        <div className="max-w-3xl">
          {experience.map((item, index) => (
            <TimelineItem
              key={`${item.company}-${item.period}`}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
