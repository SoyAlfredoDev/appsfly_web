import { type ReactNode } from "react";
import { Container } from "./Container";

interface PageSectionProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

/**
 * Standard page section with vertical spacing and optional container.
 */
export function PageSection({
  children,
  className = "",
  containerClassName = "",
}: PageSectionProps) {
  return (
    <section className={`py-[var(--spacing-section)] ${className}`.trim()}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
