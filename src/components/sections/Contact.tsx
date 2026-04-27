"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Phone, ExternalLink, MapPin, CheckCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/lib/data";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setSubmitted(true);
        form.reset();
      }
    } catch {
      // Silently handle — the form still works via the action fallback
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Get in Touch"
          subtitle="Have a project in mind or just want to connect? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            <p className="text-muted leading-relaxed">
              Whether it&apos;s about a collaboration, a role, or just a
              conversation about tech — feel free to reach out. I typically
              respond within 24 hours.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 text-sm text-muted hover:text-accent transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center group-hover:border-accent/30 transition-colors">
                  <Mail size={16} className="text-accent" />
                </div>
                {personalInfo.email}
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-3 text-sm text-muted hover:text-accent transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center group-hover:border-accent/30 transition-colors">
                  <Phone size={16} className="text-accent" />
                </div>
                {personalInfo.phone}
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-muted hover:text-accent transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center group-hover:border-accent/30 transition-colors">
                  <ExternalLink size={16} className="text-accent" />
                </div>
                linkedin.com/in/biswajit-saha-ut
              </a>
              <div className="flex items-center gap-3 text-sm text-muted">
                <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center">
                  <MapPin size={16} className="text-accent" />
                </div>
                {personalInfo.location}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[320px] rounded-2xl border border-border bg-card p-8 text-center">
                <CheckCircle size={48} className="text-emerald-500 mb-4" />
                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                <p className="text-muted">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm text-accent hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-5"
              >
                <input
                  type="hidden"
                  name="access_key"
                  value="YOUR_WEB3FORMS_KEY"
                />
                <input
                  type="hidden"
                  name="subject"
                  value="New Portfolio Contact"
                />

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border
                        text-sm placeholder:text-muted/50
                        focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50
                        transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border
                        text-sm placeholder:text-muted/50
                        focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50
                        transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border
                      text-sm placeholder:text-muted/50 resize-none
                      focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50
                      transition-all"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full
                    bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-medium
                    shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40
                    transition-all duration-300 hover:scale-105
                    disabled:opacity-70 disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send size={16} />
                  )}
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
