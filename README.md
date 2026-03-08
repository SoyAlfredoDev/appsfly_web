# AppsFly Web

Professional website for AppsFly digital agency. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
  layout.tsx          # Root layout
  page.tsx            # Home (Inicio)
  globals.css         # Global styles & design tokens
  servicios/
  portafolio/
  nosotros/
  contacto/
components/
  layout/             # Container, PageSection, Footer
  navigation/         # Header (navbar)
  ui/                 # PagePlaceholder, etc.
lib/
  constants.ts        # Nav links, CTA, site name
```

## Design System

Brand colors are defined as CSS custom properties in `app/globals.css`:

- `--color-primary`: #01C676
- `--color-secondary`: #094FD1
- `--color-dark`: #021F41
- `--color-white`: #FFFFFF

Use Tailwind classes: `text-primary`, `bg-secondary`, `text-dark`, etc.

## Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
