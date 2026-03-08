import { type ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
}

/**
 * Reusable container with consistent max-width and horizontal padding.
 * Aligns with the design system spacing variables.
 */
export function Container({
  children,
  className = "",
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component className={`container-app ${className}`.trim()}>
      {children}
    </Component>
  );
}
