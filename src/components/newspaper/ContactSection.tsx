"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { portfolio } from "@/lib/portfolio-data";
import { fadeUp, staggerContainer, viewportOnce } from "./motion";
import { Github, Mail, Send, CheckCircle2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ContactSection() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    if (!email.trim() || !message.trim()) {
      toast({
        title: "Hold the press!",
        description: "Both the byline and the wire are required.",
        variant: "destructive",
      });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), message: message.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to file your story.");
      }
      setSent(true);
      toast({
        title: "Story filed. ✓",
        description: `Your dispatch has been routed to ${portfolio.name}. Expect a reply soon.`,
      });
      setEmail("");
      setMessage("");
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      toast({
        title: "Press room error",
        description:
          err instanceof Error
            ? err.message
            : "Couldn't file your story. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <motion.div
          variants={fadeUp}
          className="flex items-end justify-between flex-wrap gap-2 mb-6 double-rule-bottom pb-2"
        >
          <h3 className="font-headline font-black text-3xl sm:text-5xl tracking-tight">
            The Wire Room
          </h3>
          <span className="font-condensed text-xs tracking-[0.2em] uppercase text-muted-foreground">
            § 06 — Send a Dispatch
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-2 border-news-ink bg-card">
          {/* Left — pitch */}
          <motion.div
            variants={fadeUp}
            className="p-6 sm:p-8 flex flex-col justify-center border-b-2 lg:border-b-0 lg:border-r-2 border-news-ink"
          >
            <span className="ink-stamp self-start mb-4">
              Now Hiring · Open Source
            </span>
            <h4 className="font-headline font-black text-2xl sm:text-4xl leading-[1.05] tracking-tight mb-4">
              Got a story worth shipping?
            </h4>
            <p className="font-serif-body text-base leading-relaxed text-foreground/85 mb-6">
              I&rsquo;m open to{" "}
              <span className="font-semibold text-news-red">
                {portfolio.openTo.join(" · ")}
              </span>
              . Pitch me a project, a role, or an open-source collaboration and
              I&rsquo;ll get back to you before the next edition goes to press.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={portfolio.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border-2 border-news-ink px-4 py-2 font-condensed text-sm tracking-[0.16em] uppercase hover:bg-news-ink hover:text-news-paper transition-colors"
              >
                <Github className="w-4 h-4" />
                @{portfolio.handle}
              </a>
              <a
                href={`mailto:hello@${portfolio.handle}.dev`}
                className="inline-flex items-center gap-2 border-2 border-news-ink px-4 py-2 font-condensed text-sm tracking-[0.16em] uppercase hover:bg-news-ink hover:text-news-paper transition-colors"
              >
                <Mail className="w-4 h-4" />
                Send Email
              </a>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            variants={fadeUp}
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 flex flex-col gap-4"
          >
            <label className="block">
              <span className="font-condensed text-xs tracking-[0.2em] uppercase text-muted-foreground">
                Your Byline (Email)
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="editor@yourpaper.com"
                className="mt-1 w-full border-2 border-news-ink bg-background px-3 py-2 font-serif-body text-base focus:outline-none focus:border-news-red transition-colors"
              />
            </label>
            <label className="block flex-1 flex flex-col">
              <span className="font-condensed text-xs tracking-[0.2em] uppercase text-muted-foreground">
                The Dispatch
              </span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder="Pitch your story, role or collaboration…"
                className="mt-1 w-full flex-1 border-2 border-news-ink bg-background px-3 py-2 font-serif-body text-base focus:outline-none focus:border-news-red transition-colors resize-none"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-news-ink text-news-paper px-5 py-3 font-condensed text-sm tracking-[0.2em] uppercase hover:bg-news-red transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={sent || submitting}
            >
              {sent ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Filed — Thank You
                </>
              ) : submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Filing…
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  File the Story
                </>
              )}
            </button>
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
}
