"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  MapPin,
  Mail,
  Layers,
  Cloud,
  Boxes,
  Brain,
  Shield,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { personalInfo, metrics, executivePillars } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  layers: Layers,
  cloud: Cloud,
  boxes: Boxes,
  brain: Brain,
  shield: Shield,
  users: Users,
};

export function ExecutiveSummary() {
  return (
    <section id="summary" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Executive Summary"
          title="Engineering at enterprise scale"
          subtitle="Senior engineer turning complex, multi-team initiatives into self-service platforms that ship faster and scale reliably."
        />

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="relative mx-auto w-60 sm:w-72 lg:w-full max-w-sm">
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/40 to-transparent" />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border">
                <Image
                  src={personalInfo.profileImage}
                  alt={`${personalInfo.name}, ${personalInfo.title}`}
                  fill
                  sizes="(max-width: 1024px) 18rem, 22rem"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 text-sm">
              <div className="flex items-center gap-2 text-muted">
                <MapPin size={16} className="text-accent" />
                {personalInfo.location}
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-muted hover:text-accent transition-colors"
              >
                <Mail size={16} className="text-accent" />
                {personalInfo.email}
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted hover:text-accent transition-colors"
              >
                <span className="text-accent">
                  <LinkedInIcon size={16} />
                </span>
                linkedin.com/in/biswajit-saha-ut
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3 space-y-5"
          >
            <p className="text-lg leading-relaxed text-muted">
              I&apos;m a{" "}
              <span className="text-foreground font-medium">
                Senior Software Engineer
              </span>{" "}
              with {personalInfo.yearsExperience} years building at the
              intersection of{" "}
              <span className="text-foreground font-medium">
                enterprise platforms, cloud-native systems, and AI
              </span>
              . My career spans MERN-stack applications, large-scale e-commerce
              modernization, AI agent platforms at Dell, and now{" "}
              <span className="text-foreground font-medium">
                digital twin engineering at General Motors
              </span>
              .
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
              . I specialize in turning ambiguous, multi-team problems into
              opinionated, secure, self-service platforms — from RAG pipelines
              and multi-agent systems to Kubernetes-based architectures with
              full observability.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {executivePillars.map((pillar, i) => {
                const Icon = iconMap[pillar.icon] ?? Layers;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="rounded-xl border border-border bg-card p-4 hover:border-accent/30 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
                        <Icon size={16} />
                      </span>
                      <h3 className="font-semibold text-sm">{pillar.title}</h3>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 rounded-2xl border border-border bg-card"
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
