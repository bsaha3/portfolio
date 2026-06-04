"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Download } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkedInIcon, GitHubIcon } from "@/components/ui/BrandIcons";
import { personalInfo } from "@/lib/data";

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/[^0-9+]/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: personalInfo.location,
    href: null,
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          subtitle="Open to senior engineering roles, architecture conversations, and collaboration."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              const content = (
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-muted">{method.label}</p>
                    <p className="font-medium">{method.value}</p>
                  </div>
                </div>
              );

              return (
                <motion.div
                  key={method.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="rounded-xl border border-border bg-card p-5 hover:border-accent/30 transition-all duration-300"
                >
                  {method.href ? (
                    <a href={method.href} className="block">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-2xl border border-border bg-card p-8 flex flex-col justify-center"
          >
            <h3 className="text-xl font-semibold mb-3">
              Reach out directly
            </h3>
            <p className="text-muted mb-8">
              Whether it&apos;s a new opportunity or a technical conversation, my
              inbox is always open.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-white hover:opacity-90 transition-opacity"
              >
                <Mail size={18} />
                Email Me
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium hover:border-accent/30 hover:text-accent transition-all duration-300"
              >
                <LinkedInIcon size={18} />
                LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium hover:border-accent/30 hover:text-accent transition-all duration-300"
              >
                <GitHubIcon size={18} />
                GitHub
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium hover:border-accent/30 hover:text-accent transition-all duration-300"
              >
                <Download size={18} />
                Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
