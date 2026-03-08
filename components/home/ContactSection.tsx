"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

const projectTypes = [
  { value: "", label: "Selecciona el tipo de proyecto" },
  { value: "landing", label: "Landing page" },
  { value: "tienda", label: "Tienda online" },
  { value: "sistema", label: "Sistema a medida" },
  { value: "chat", label: "Chat automatizado" },
  { value: "otro", label: "Otro" },
];

const reasons = [
  "Respuesta en menos de 24 horas",
  "Presupuesto sin compromiso",
  "Enfoque en resultados",
];

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => setIsSubmitting(false), 1000);
  }

  return (
    <SectionContainer variant="muted">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          label="Contacto"
          title="Hablemos de tu proyecto"
          subtitle="Completa el formulario y nos pondremos en contacto contigo a la brevedad."
        />
        <div className="grid gap-10 lg:grid-cols-5">
          <motion.aside
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
              <h3 className="font-semibold text-dark text-lg">Datos de contacto</h3>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-medium">
                    @
                  </span>
                  <div>
                    <p className="font-medium text-dark">Correo</p>
                    <p className="text-muted">[correo@empresa.com]</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-medium">
                    •
                  </span>
                  <div>
                    <p className="font-medium text-dark">WhatsApp</p>
                    <p className="text-muted">[número de WhatsApp]</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-medium">
                    ◷
                  </span>
                  <div>
                    <p className="font-medium text-dark">Disponibilidad</p>
                    <p className="text-muted">Lun – Vie, 9:00 – 18:00</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
              <p className="font-semibold text-dark text-sm">¿Por qué escribirnos?</p>
              <ul className="mt-3 space-y-2">
                {reasons.map((reason, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-dark/90">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
          <motion.form
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-2xl border border-border bg-white p-6 shadow-card md:p-8"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-dark mb-1.5"
                >
                  Nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="Tu nombre"
                  className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-dark placeholder:text-muted transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-dark mb-1.5"
                >
                  Correo electrónico
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="tu@correo.com"
                  className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-dark placeholder:text-muted transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-sm font-medium text-dark mb-1.5"
                >
                  Tipo de proyecto
                </label>
                <select
                  id="contact-type"
                  name="projectType"
                  className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-dark transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  {projectTypes.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-dark mb-1.5"
                >
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Cuéntanos sobre tu proyecto..."
                  className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-dark placeholder:text-muted transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-y min-h-[120px]"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-primary py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 hover:-translate-y-0.5"
              >
                {isSubmitting ? "Enviando..." : "Enviar mensaje"}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </SectionContainer>
  );
}
