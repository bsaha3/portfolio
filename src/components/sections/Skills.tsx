"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Cloud,
  Shield,
  Activity,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills, type SkillGroup as SkillGroupType } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  monitor: Monitor,
  server: Server,
  database: Database,
  cloud: Cloud,
  shield: Shield,
  activity: Activity,
};

function SkillGroup({
  group,
  index,
}: {
  group: SkillGroupType;
  index: number;
}) {
  const Icon = iconMap[group.icon] ?? Monitor;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="rounded-2xl border border-border bg-card p-6 hover:border-accent/30 transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
          <Icon size={20} />
        </div>
        <h3 className="font-semibold tracking-tight">{group.category}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1.5 rounded-lg text-sm font-mono bg-background border border-border text-muted hover:border-accent/30 hover:text-accent transition-colors cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills Architecture"
          subtitle="A full-stack toolkit organized by layer — from interface to infrastructure, security, and observability."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, index) => (
            <SkillGroup key={group.category} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
