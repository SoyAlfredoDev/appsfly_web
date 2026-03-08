import { type ReactNode } from "react";

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
  /** Use alternate background for visual rhythm */
  variant?: "default" | "muted" | "dark";
}

export function SectionContainer({
  children,
  className = "",
  variant = "default",
}: SectionContainerProps) {
  const bgClass =
    variant === "muted"
      ? "bg-surface-muted/80"
      : variant === "dark"
        ? "bg-dark text-dark-foreground"
        : "bg-white";

  return (
    <section
      className={`relative py-14 md:py-20 lg:py-24 ${bgClass} ${className}`.trim()}
    >
      <div className="container-app relative z-10">{children}</div>
    </section>
  );
}
