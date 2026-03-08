"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";

const serviceIcons = [
  <svg key="landing" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12 8.954 17.25 22.05 12M2.25 6.75l6.204 5.25L22.05 6.75" />
  </svg>,
  <svg key="store" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
  </svg>,
  <svg key="system" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
  </svg>,
  <svg key="chat" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
  </svg>,
];

const services = [
  {
    title: "Landing Pages",
    description:
      "Páginas de aterrizaje optimizadas para conversión. Diseño profesional y técnico para que cada visita cuente.",
    features: ["Diseño responsive", "Optimización SEO", "Formularios y CTAs"],
  },
  {
    title: "Tiendas Online",
    description:
      "E-commerce listo para vender. Catálogo, carrito, pagos y gestión de pedidos en una solución moderna.",
    features: ["Catálogo y carrito", "Pasarelas de pago", "Panel de administración"],
  },
  {
    title: "Sistemas a medida",
    description:
      "Desarrollo de aplicaciones y sistemas personalizados para automatizar y mejorar tus procesos.",
    features: ["A medida", "Escalable", "Integraciones"],
  },
  {
    title: "Chats automatizados",
    description:
      "Atención 24/7 con bots y flujos conversacionales que cualifican leads y resuelven consultas frecuentes.",
    features: ["WhatsApp y web", "Flujos personalizados", "Integración CRM"],
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export function ServicesSection() {
  return (
    <SectionContainer variant="muted">
      <SectionHeading
        label="Qué hacemos"
        title="Servicios"
        subtitle="Soluciones digitales pensadas para que tu negocio crezca y convierta mejor."
      />
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {services.map((service, index) => (
          <motion.div key={index} variants={item}>
            <ServiceCard
              title={service.title}
              description={service.description}
              features={service.features}
              href="/servicios"
              ctaLabel="Más información"
              icon={serviceIcons[index]}
            />
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  );
}
