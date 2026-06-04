"use client";

import { motion } from "framer-motion";
import {
  Compass,
  GitMerge,
  GraduationCap,
  Network,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { leadership } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  compass: Compass,
  "git-merge": GitMerge,
  "graduation-cap": GraduationCap,
  network: Network,
  lightbulb: Lightbulb,
};

export function Leadership() {
  return (
    <section id="leadership" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Beyond the Code"
          title="Leadership & Impact"
          subtitle="Senior engineering is as much about people, decisions, and direction as it is about code."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {leadership.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Compass;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl border border-border bg-card p-6 hover:border-accent/30 transition-all duration-300"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
