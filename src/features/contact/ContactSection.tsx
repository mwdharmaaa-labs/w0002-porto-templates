"use client";

import { useState, type FormEvent } from "react";
import { Check, ChevronDown, Copy, Mail, Send } from "lucide-react";
import type { PortfolioConfig } from "@/core/config/schema";

interface ContactSectionProps {
  profile: PortfolioConfig["profile"];
}

type SubmitState = "idle" | "submitting" | "success" | "error";

export function ContactSection({ profile }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Project Inquiry");
  const [message, setMessage] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string; message?: string };
      if (!response.ok || !data.ok) {
        setState("error");
        setFeedback(data.error ?? "Could not send message. Please check your input.");
        return;
      }

      setState("success");
      setFeedback(data.message ?? "Message validated and received.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setState("error");
      setFeedback("Network error while sending message. Please try again.");
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-16"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
            Contact
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Let&apos;s build something durable.
          </h2>
          <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
            Reach out for product engineering, architecture reviews, or senior full-stack opportunities.
          </p>

          <div className="mt-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <Mail className="h-3.5 w-3.5 text-[var(--text-eyebrow)]" />
              <span>Direct Email</span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="font-mono-data text-sm font-medium text-[var(--text-primary)] hover:underline"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)] cursor-pointer"
              >
                {copied ? <Check className="h-3 w-3 text-[var(--text-eyebrow)]" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7 lg:col-span-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--text-primary)]">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[var(--border-strong)] focus:ring-2 focus:ring-[var(--ring-focus)]"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--text-primary)]">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[var(--border-strong)] focus:ring-2 focus:ring-[var(--ring-focus)]"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-topic" className="block text-xs font-medium text-[var(--text-primary)]">
              Topic
            </label>
            <div className="relative mt-1.5">
              <select
                id="contact-topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className="w-full appearance-none rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-2.5 pl-3.5 pr-10 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--border-strong)] focus:ring-2 focus:ring-[var(--ring-focus)] cursor-pointer"
              >
                <option value="Project Inquiry">Project Inquiry</option>
                <option value="Full-Time Role">Full-Time Role</option>
                <option value="Technical Advisory">Technical Advisory</option>
                <option value="General">General</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--text-primary)]">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Share brief context, timeline, or goals..."
              className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[var(--border-strong)] focus:ring-2 focus:ring-[var(--ring-focus)]"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={state === "submitting"}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--bg-primary-btn)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary-btn)] transition hover:bg-[var(--bg-primary-btn-hover)] disabled:opacity-60 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{state === "submitting" ? "Sending..." : "Send Message"}</span>
            </button>

            {feedback ? (
              <p
                role="status"
                className={`text-xs font-medium ${
                  state === "error"
                    ? "text-red-700"
                    : "text-[var(--text-eyebrow)]"
                }`}
              >
                {feedback}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
