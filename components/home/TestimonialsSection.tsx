"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/ui/TestimonialCard";

const testimonials = [
  {
    quote:
      "[Comentario del cliente sobre su experiencia con AppsFly, resultados obtenidos o recomendación.]",
    authorName: "[Nombre del cliente]",
    authorRole: "[Cargo o empresa]",
  },
  {
    quote:
      "[Comentario del cliente sobre su experiencia con AppsFly, resultados obtenidos o recomendación.]",
    authorName: "[Nombre del cliente]",
    authorRole: "[Cargo o empresa]",
  },
  {
    quote:
      "[Comentario del cliente sobre su experiencia con AppsFly, resultados obtenidos o recomendación.]",
    authorName: "[Nombre del cliente]",
    authorRole: "[Cargo o empresa]",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export function TestimonialsSection() {
  return (
    <SectionContainer>
      <SectionHeading
        label="Testimonios"
        title="Lo que dicen nuestros clientes"
        subtitle="Experiencias de quienes ya confiaron en nosotros para su presencia digital."
      />
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        className="grid gap-6 md:grid-cols-3"
      >
        {testimonials.map((t, index) => (
          <motion.div key={index} variants={item}>
            <TestimonialCard
              quote={t.quote}
              authorName={t.authorName}
              authorRole={t.authorRole}
            />
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  );
}
