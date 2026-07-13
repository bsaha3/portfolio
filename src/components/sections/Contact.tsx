"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { personalInfo } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          subtitle="Open to senior engineering roles, architecture conversations, and collaboration."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="rounded-2xl border border-border bg-card p-8 flex flex-col justify-center"
        >
          <h3 className="text-xl font-semibold mb-3">Reach out directly</h3>
          <p className="text-muted mb-8">
            Whether it&apos;s a new opportunity or a technical conversation, I&apos;m
            happy to connect.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium hover:border-accent/30 hover:text-accent transition-all duration-300"
            >
              <LinkedInIcon size={18} />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
