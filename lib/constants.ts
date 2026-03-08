/**
 * Navigation and routing constants for AppsFly
 */

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/portafolio", label: "Portafolio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const CTA_LABEL = "Cotizar proyecto";
export const CTA_HREF = "/contacto";

export const SITE_NAME = "AppsFly";
