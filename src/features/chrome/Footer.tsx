import Link from "next/link";
import { ArrowUpRight, FileText, Github, Globe, Linkedin, Mail, Twitter } from "lucide-react";
import type { PortfolioConfig } from "@/core/config/schema";

interface FooterProps {
  config: PortfolioConfig;
}

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  x: Twitter,
  mail: Mail,
  globe: Globe,
  file: FileText,
};

export function Footer({ config }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {config.meta.copyrightName}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {config.profile.role} - {config.profile.location} ({year})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {config.profile.socials.map((social) => {
            const Icon = iconMap[social.icon];
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{social.label}</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            );
          })}
          <Link
            href="/cv"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Print CV</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
