"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export interface ServiceCardProps {
  title: string;
  description: string;
  features?: string[];
  href?: string;
  ctaLabel?: string;
  icon?: React.ReactNode;
}

export function ServiceCard({
  title,
  description,
  features = [],
  href = "/servicios",
  ctaLabel = "Más información",
  icon,
}: ServiceCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-card transition-all hover:border-primary/25 hover:shadow-card-hover md:p-7"
    >
      {icon && (
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-semibold text-dark font-heading">{title}</h3>
      <p className="mt-3 flex-1 text-muted leading-relaxed">{description}</p>
      {features.length > 0 && (
        <ul className="mt-5 space-y-2">
          {features.map((feature, i) => (
            <li
              key={i}
              className="flex items-center gap-2.5 text-sm text-dark/90"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {feature}
            </li>
          ))}
        </ul>
      )}
      <Link
        href={href}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
      >
        {ctaLabel}
        <span className="transition-transform group-hover:translate-x-0.5">→</span>
      </Link>
    </motion.article>
  );
}
