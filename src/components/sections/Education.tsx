"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, Loader } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, certifications } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Foundation"
          title="Education & Certifications"
          subtitle="Academic grounding and professional credentials — including active, in-progress learning."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <GraduationCap size={20} className="text-accent" />
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="rounded-xl border border-border bg-card p-5 hover:border-accent/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent shrink-0 text-lg font-bold">
                      {edu.logo === "ut" ? "UT" : "BP"}
                    </div>
                    <div>
                      <h4 className="font-semibold">{edu.degree}</h4>
                      <p className="text-sm text-accent">{edu.field}</p>
                      <p className="text-sm text-muted mt-1">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-muted mt-1 flex items-center gap-1">
                        <Calendar size={12} />
                        {edu.period}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Award size={20} className="text-accent" />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => {
                const inProgress = cert.status === "in-progress";
                return (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="rounded-xl border border-border bg-card p-5 hover:border-accent/30 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent shrink-0">
                        {inProgress ? (
                          <Loader size={20} className="animate-pulse" />
                        ) : (
                          <Award size={20} />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-semibold text-sm">{cert.name}</h4>
                          {inProgress && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wide bg-amber-500/10 text-amber-500 border border-amber-500/20">
                              In Progress
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted mt-0.5">
                          {cert.issuer}
                        </p>
                        <p className="text-xs text-muted mt-1">{cert.year}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
