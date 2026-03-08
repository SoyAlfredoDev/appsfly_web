"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioCard } from "@/components/ui/PortfolioCard";

const projects = [
  {
    title: "[Nombre del proyecto]",
    category: "[Tipo de proyecto]",
    description: "[Descripción breve del trabajo realizado y objetivo del cliente.]",
    result: "[Resultado principal o métrica destacada.]",
  },
  {
    title: "[Nombre del proyecto]",
    category: "[Tipo de proyecto]",
    description: "[Descripción breve del trabajo realizado y objetivo del cliente.]",
    result: "[Resultado principal o métrica destacada.]",
  },
  {
    title: "[Nombre del proyecto]",
    category: "[Tipo de proyecto]",
    description: "[Descripción breve del trabajo realizado y objetivo del cliente.]",
    result: "[Resultado principal o métrica destacada.]",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export function PortfolioSection() {
  return (
    <SectionContainer>
      <SectionHeading
        label="Trabajos recientes"
        title="Portafolio"
        subtitle="Algunos de los proyectos que hemos desarrollado para nuestros clientes."
      />
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project, index) => (
          <motion.div key={index} variants={item}>
            <PortfolioCard
              title={project.title}
              category={project.category}
              description={project.description}
              result={project.result}
              href="#"
            />
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  );
}
