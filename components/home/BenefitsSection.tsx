"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

const benefits = [
  "Mejor presencia digital",
  "Más confianza para tus clientes",
  "Procesos más ágiles",
  "Mejor conversión",
  "Experiencia moderna en móviles y escritorio",
  "Base lista para crecer",
];

const stats = [
  { value: "100%", label: "Responsive" },
  { value: "+", label: "Escalable" },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 },
};

export function BenefitsSection() {
  return (
    <SectionContainer>
      <SectionHeading
        title="Beneficios reales para tu negocio"
        subtitle="Invertir en una solución digital bien hecha se traduce en resultados concretos."
      />
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid flex-1 gap-3 sm:grid-cols-2"
        >
          {benefits.map((benefit, index) => (
            <motion.li
              key={index}
              variants={item}
              className="flex items-center gap-4 rounded-xl border border-border bg-white py-4 px-5 shadow-card transition-colors hover:border-primary/20 hover:bg-primary/[0.02]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
                ✓
              </span>
              <span className="font-medium text-dark">{benefit}</span>
            </motion.li>
          ))}
        </motion.ul>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex shrink-0 flex-col gap-4 sm:flex-row lg:flex-col"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="rounded-2xl border border-primary/20 bg-primary/5 px-6 py-5 text-center min-w-[140px]"
            >
              <p className="text-2xl font-bold text-primary md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-dark/80">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </SectionContainer>
  );
}
