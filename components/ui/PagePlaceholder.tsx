"use client";

import { motion } from "framer-motion";

interface PagePlaceholderProps {
  title: string;
  message?: string;
}

/**
 * Elegant placeholder for pages under construction.
 */
export function PagePlaceholder({
  title,
  message = "Esta sección será construida próximamente.",
}: PagePlaceholderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
    >
      <h1 className="text-3xl md:text-4xl font-bold font-heading text-dark mb-4">
        {title}
      </h1>
      <p className="text-muted text-lg max-w-md">
        {message}
      </p>
    </motion.div>
  );
}
