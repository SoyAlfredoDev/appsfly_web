"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export interface PortfolioCardProps {
  title: string;
  category: string;
  description: string;
  result?: string;
  href?: string;
  imagePlaceholder?: boolean;
}

export function PortfolioCard({
  title,
  category,
  description,
  result,
  href = "#",
  imagePlaceholder = true,
}: PortfolioCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group overflow-hidden rounded-2xl border border-border bg-white shadow-card transition-all hover:border-primary/20 hover:shadow-card-hover"
    >
      <div className="aspect-video relative overflow-hidden bg-surface-muted">
        {imagePlaceholder && (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-white to-secondary/10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border/80 bg-white/90 px-6 py-5">
                <div className="h-10 w-10 rounded-lg bg-primary/20" />
                <span className="text-xs font-medium text-muted">Proyecto</span>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </>
        )}
      </div>
      <div className="p-5 md:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {category}
        </p>
        <h3 className="mt-2 text-lg font-semibold text-dark font-heading leading-tight">
          {title}
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed">{description}</p>
        {result && (
          <p className="mt-3 text-sm font-medium text-dark/90">{result}</p>
        )}
        <Link
          href={href}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
        >
          Ver proyecto
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </motion.article>
  );
}
