interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  label?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  subtitle,
  label,
  className = "",
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : ""} ${className}`.trim()}
    >
      {label && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
          {label}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-dark md:text-3xl lg:text-[2.25rem] font-heading leading-[1.2]">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-muted text-base leading-relaxed md:text-lg ${align === "center" ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
