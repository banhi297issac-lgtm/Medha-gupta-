# Medha Gupta - Yoga & Wellness Website

## Overview

This is a yoga and wellness practice website for Medha Gupta, an internationally certified Yoga Therapist and Craniosacral Therapist in Patiala. The application showcases services including Craniosacral Therapy, Bach Flower Remedies, and Meditative Yoga. It features a modern, responsive landing page with sections for services, about, testimonials, pricing, and contact forms with newsletter subscription functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **Styling**: Tailwind CSS v4 with custom CSS variables for theming
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for scroll-triggered animations
- **State Management**: TanStack React Query for server state and API calls
- **Fonts**: Cormorant Garamond (serif) and DM Sans (sans-serif) from Google Fonts

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Structure**: RESTful endpoints under `/api` prefix
- **Development**: Vite dev server with HMR, proxied through Express

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains table definitions
- **Tables**: 
  - `inquiries` - Contact form submissions (name, email, subject, message)
  - `newsletter` - Email subscriptions (email, timestamp)
- **Migrations**: Drizzle Kit for schema migrations (`drizzle-kit push`)

### Build System
- **Client Build**: Vite bundles React app to `dist/public`
- **Server Build**: esbuild bundles server to `dist/index.cjs`
- **Development**: `npm run dev` starts Express server with Vite middleware
- **Production**: `npm run build` followed by `npm start`

### Key Design Patterns
- **Storage Abstraction**: `IStorage` interface in `server/storage.ts` abstracts database operations
- **Shared Schema**: Zod schemas derived from Drizzle tables for type-safe validation
- **Path Aliases**: `@/` for client source, `@shared/` for shared code, `@assets/` for attached assets

## External Dependencies

### Database
- PostgreSQL database (connection via `DATABASE_URL` environment variable)
- Drizzle ORM with `drizzle-zod` for schema-to-Zod conversion

### Third-Party Services
- Google Fonts CDN for typography
- Iconify for SVG icons (loaded via URL)

### Key NPM Packages
- `@tanstack/react-query` - Data fetching and caching
- `framer-motion` - Animation library
- `embla-carousel-react` - Carousel/slider component
- `zod` + `zod-validation-error` - Runtime validation
- `connect-pg-simple` - PostgreSQL session storage (available if sessions needed)

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal` - Error overlay in development
- `@replit/vite-plugin-cartographer` and `@replit/vite-plugin-dev-banner` - Development tools
- Custom `vite-plugin-meta-images` for OpenGraph image handling