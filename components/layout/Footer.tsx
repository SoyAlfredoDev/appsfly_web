import Link from "next/link";
import { Container } from "./Container";
import { SITE_NAME } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-muted/90">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 py-10 md:flex-row">
          <Link
            href="/"
            className="text-lg font-bold text-dark transition-colors hover:text-primary"
          >
            {SITE_NAME}
          </Link>
          <p className="text-sm text-muted">
            © {currentYear} {SITE_NAME}. Todos los derechos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
