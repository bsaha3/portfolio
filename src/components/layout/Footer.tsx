import { Mail } from "lucide-react";
import { LinkedInIcon, GitHubIcon } from "@/components/ui/BrandIcons";
import { personalInfo } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-semibold tracking-tight">{personalInfo.name}</p>
          <p className="mt-1 text-sm text-muted">
            {personalInfo.title} · {personalInfo.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted hover:text-accent hover:border-accent/30 transition-colors"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted hover:text-accent hover:border-accent/30 transition-colors"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted hover:text-accent hover:border-accent/30 transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-8 pt-6 border-t border-border/60 text-center text-xs text-muted">
        &copy; {new Date().getFullYear()} {personalInfo.name}. Built with Next.js
        &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
