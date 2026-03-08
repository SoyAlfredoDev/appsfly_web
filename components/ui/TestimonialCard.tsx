"use client";

import { motion } from "framer-motion";

export interface TestimonialCardProps {
  quote: string;
  authorName: string;
  authorRole: string;
}

export function TestimonialCard({
  quote,
  authorName,
  authorRole,
}: TestimonialCardProps) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-card transition-all hover:shadow-card-hover md:p-7"
    >
      <span
        className="mb-4 block text-4xl font-serif leading-none text-primary/30"
        aria-hidden
      >
        “
      </span>
      <p className="flex-1 text-dark/90 leading-relaxed">&ldquo;{quote}&rdquo;</p>
      <footer className="mt-5 flex items-center gap-4 border-t border-border pt-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
          {authorName.charAt(0)}
        </div>
        <div className="min-w-0">
          <cite className="not-italic font-semibold text-dark block truncate">
            {authorName}
          </cite>
          <p className="text-sm text-muted">{authorRole}</p>
        </div>
      </footer>
    </motion.blockquote>
  );
}
