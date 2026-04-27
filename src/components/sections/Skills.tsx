"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Brain,
  Cloud,
  Database,
  Activity,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  monitor: <Monitor size={20} />,
  server: <Server size={20} />,
  brain: <Brain size={20} />,
  cloud: <Cloud size={20} />,
  database: <Database size={20} />,
  activity: <Activity size={20} />,
};

function SkillGroup({
  group,
  index,
}: {
  group: (typeof skills)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="rounded-2xl border border-border bg-card p-6 hover:border-accent/20 transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
          {iconMap[group.icon]}
        </div>
        <h3 className="font-semibold">{group.category}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill, sIdx) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + sIdx * 0.03 }}
            className="px-3 py-1.5 rounded-lg text-sm font-mono bg-background border border-border text-muted
              hover:border-accent/30 hover:text-accent transition-all duration-200 cursor-default"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Technical Skills"
          subtitle="Technologies and tools I work with across the full stack"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, index) => (
            <SkillGroup key={group.category} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
