"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stepIcons = [
  <svg key="1" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
  </svg>,
  <svg key="2" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 8-4.965 2.25 2.25 0 0 1 2.41-2.246 3 3 0 0 0 5.77-1.128 2.25 2.25 0 0 1 2.4-2.246 4.5 4.5 0 0 1 8 4.965 2.25 2.25 0 0 1-2.41 2.246 3 3 0 0 0-5.77 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 1-8-4.965 2.25 2.25 0 0 1 2.41-2.246 3 3 0 0 0 5.77-1.128 2.25 2.25 0 0 1 2.4-2.246 4.5 4.5 0 0 1 8 4.965Z" />
  </svg>,
  <svg key="3" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
  </svg>,
];

const steps = [
  {
    number: 1,
    title: "Cuéntanos tu proyecto",
    description:
      "Comparte tu idea, objetivos y necesidades. Definimos alcance y expectativas para alinear el resultado.",
  },
  {
    number: 2,
    title: "Diseñamos la mejor solución",
    description:
      "Trabajamos en propuesta, diseño y desarrollo. Te mantenemos informado en cada etapa clave.",
  },
  {
    number: 3,
    title: "Lanzamos y optimizamos",
    description:
      "Ponemos tu proyecto en marcha y te acompañamos con soporte y mejoras según resultados.",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function ProcessSection() {
  return (
    <SectionContainer variant="muted">
      <SectionHeading
        label="Metodología"
        title="Así trabajamos"
        subtitle="Un proceso claro y colaborativo para llevar tu proyecto digital al siguiente nivel."
      />
      <motion.ol
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        className="relative grid gap-10 md:grid-cols-3 md:gap-8"
      >
        <div
          className="absolute left-1/2 top-16 hidden h-0.5 w-full max-w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block"
          aria-hidden
        />
        {steps.map((step) => (
          <motion.li
            key={step.number}
            variants={item}
            className="relative flex flex-col items-center text-center"
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-primary bg-white text-primary shadow-card"
            >
              {stepIcons[step.number - 1]}
            </motion.div>
            <h3 className="mt-5 text-lg font-semibold text-dark font-heading">
              {step.title}
            </h3>
            <p className="mt-2 max-w-xs text-muted text-sm leading-relaxed md:text-base">
              {step.description}
            </p>
          </motion.li>
        ))}
      </motion.ol>
    </SectionContainer>
  );
}
