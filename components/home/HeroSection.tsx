"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function HeroSection() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden border-b border-border bg-white pt-20 pb-16 md:pt-28 md:pb-24 lg:pt-32 lg:pb-28">
      {/* Background: gradient + grid + glow */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] via-transparent to-secondary/[0.03]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_70%_-20%,var(--color-primary)_0.08%,transparent_50%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_60%,var(--color-secondary)_0.06%,transparent_50%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-[0.4]"
        aria-hidden
      />

      <div className="container-app relative z-10">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="max-w-xl"
          >
            <motion.div variants={item} className="mb-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                Agencia digital
              </span>
              <span className="inline-flex items-center rounded-full border border-border bg-white px-4 py-1.5 text-sm font-medium text-muted shadow-card">
                Desarrollo web · Apps · SaaS
              </span>
            </motion.div>
            <motion.h1
              variants={item}
              className="text-3xl font-bold leading-[1.15] tracking-tight text-dark md:text-4xl lg:text-[2.75rem] xl:text-5xl font-heading"
            >
              Desarrollo web y sistemas para hacer crecer tu negocio
            </motion.h1>
            <motion.p
              variants={item}
              className="mt-6 text-lg leading-relaxed text-muted md:text-xl max-w-lg"
            >
              Landing pages, tiendas online, sistemas personalizados y
              automatización digital para marcas que quieren verse profesionales
              y vender más.
            </motion.p>
            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                href="/servicios"
                className="inline-flex items-center justify-center rounded-xl bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5"
              >
                Ver servicios
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center rounded-xl border-2 border-dark bg-transparent px-7 py-3.5 text-base font-semibold text-dark transition-all hover:bg-dark hover:text-white hover:-translate-y-0.5"
              >
                Cotizar proyecto
              </Link>
            </motion.div>
          </motion.div>

          {/* Desktop: dashboard mockup with floating cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="rounded-2xl border border-border bg-white/90 shadow-card-hover p-5 backdrop-blur-sm">
                <div className="flex items-center gap-2 border-b border-border pb-3 mb-4">
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-red-400/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="flex-1 rounded-md bg-surface-muted h-6 mx-4 max-w-[180px]" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 + i * 0.04 }}
                      className="rounded-xl border border-border bg-white p-4 shadow-sm"
                    >
                      <div className="h-2 w-3/4 rounded bg-primary/20 mb-3" />
                      <div className="h-2 w-full rounded bg-surface-muted" />
                      <div className="mt-2 h-2 w-5/6 rounded bg-surface-muted" />
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="h-9 flex-1 rounded-lg bg-primary/15 border border-primary/20"
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.75 }}
                    className="h-9 w-28 rounded-lg bg-secondary/15 border border-secondary/20"
                  />
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, x: 10, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                className="absolute -right-4 -top-4 rounded-xl border border-border bg-white p-3 shadow-card-hover"
              >
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/20" />
                  <div className="space-y-1">
                    <div className="h-2 w-16 rounded bg-dark/80" />
                    <div className="h-1.5 w-12 rounded bg-muted" />
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -10, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                className="absolute -bottom-3 left-0 rounded-xl border border-border bg-white p-3 shadow-card-hover"
              >
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  <div className="h-2 w-14 rounded bg-secondary/30" />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Mobile: compact visual */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="relative lg:hidden"
          >
            <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 via-white to-secondary/5 p-5 shadow-card">
              <div className="rounded-xl border border-border bg-white/90 p-4">
                <div className="flex gap-2 mb-3">
                  <div className="h-2 flex-1 rounded bg-primary/20" />
                  <div className="h-2 w-12 rounded bg-secondary/20" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="rounded-lg bg-surface-muted/80 h-14"
                    />
                  ))}
                </div>
                <div className="mt-3 h-8 rounded-lg bg-primary/15" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
