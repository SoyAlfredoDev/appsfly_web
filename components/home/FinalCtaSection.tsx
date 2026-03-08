"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-dark py-20 md:py-24 lg:py-28">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,var(--color-primary)_0.12%,transparent_50%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_20%,var(--color-secondary)_0.08%,transparent_50%)]"
        aria-hidden
      />
      <div className="container-app relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl"
        >
          <h2 className="text-2xl font-bold leading-tight text-white md:text-4xl lg:text-[2.75rem] font-heading">
            Tu próximo proyecto digital puede empezar hoy
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/85 max-w-xl mx-auto">
            Cuéntanos lo que necesitas y te ayudaremos a construir una solución
            moderna, funcional y pensada para crecer.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
          >
            Cotizar proyecto
          </Link>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border-2 border-white/40 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/15 hover:border-white/60 hover:-translate-y-0.5"
          >
            Hablar por WhatsApp
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-12 flex items-center justify-center gap-6 text-sm text-white/60"
        >
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Sin compromiso
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary/60" />
            Respuesta rápida
          </span>
        </motion.div>
      </div>
    </section>
  );
}
