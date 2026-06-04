"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink, FileText, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo, resumeHighlights } from "@/lib/data";

export function Resume() {
  return (
    <section id="resume" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Resume"
          title="Experience at a Glance"
          subtitle="Preview the full resume below, or download a copy to review offline."
        />

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <FileText size={20} />
                </div>
                <div>
                  <p className="font-semibold">{personalInfo.name}</p>
                  <p className="text-sm text-muted">{personalInfo.title}</p>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {resumeHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-muted"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-accent shrink-0 mt-0.5"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-white font-medium shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Download size={16} />
                  Download PDF
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-border bg-background font-medium hover:bg-card-hover transition-all duration-300 hover:-translate-y-0.5"
                >
                  <ExternalLink size={16} />
                  Open in Tab
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div className="rounded-2xl border border-border bg-card p-2 overflow-hidden">
              <iframe
                src={`${personalInfo.resumeUrl}#view=FitH`}
                title={`${personalInfo.name} Resume`}
                className="w-full h-[600px] rounded-xl border border-border bg-white"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
