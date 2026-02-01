# Naming Legacy

## Overview

Naming Legacy is a privacy-first, client-side baby name generator web application that helps users discover authentic names from 8 rich cultural traditions (Indian, Chinese, Japanese, Arabic, African, Irish, Biblical, and English/American heritage). The application runs entirely in the browser with no backend dependencies, storing all user data locally via localStorage. Built with React, TypeScript, and Vite, it features a modern UI using shadcn/ui components and Tailwind CSS with 3,900+ curated baby names.

**Recent Updates (December 2025)**
- **E-E-A-T Improvements for AdSense Approval:**
  - About page now features founder bio: Lee Szkotnicki, PhD in Genetics from Duke University
  - AuthorByline component added to all 27 blog articles with author credentials
  - SEO article schema updated with proper author attribution ("Lee Szkotnicki, PhD")
- **NEW: Name Showdown Game** - Interactive tournament-style game to help users choose their favorite name
  - Face-off names in head-to-head battles
  - Tournament bracket progression with round tracking
  - Animated card selections with confetti winner celebration
  - Can be played with generated results or saved favorites
  - Built with framer-motion animations and canvas-confetti effects
- Enhanced GeneratedName type to include category information for better context
- Site domain: naminglegacy.com
- Content: 34 pages including 28 published blog articles (~55,300+ words)
- Header navigation with Blog, About, and FAQ links
- **Comprehensive SEO enhancements:**
  - JSON-LD Article schema markup on all 28 blog articles
  - Enhanced Open Graph tags (og:type, og:url, og:site_name)
  - Twitter Card meta tags (twitter:card)
  - Proper robots.txt for search engine crawling
  - Structured data with article metadata (headline, datePublished, author, articleSection, wordCount)

**Founder Information**
- Lee Szkotnicki, PhD in Genetics from Duke University
- Passion for names and their cultural importance
- Content author for all blog articles

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (single-page application with minimal routes)

**UI Component System**
- shadcn/ui components built on Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom theme configuration
- Dark/light mode theming via next-themes with system preference detection
- Custom CSS variables for theme colors defined in `client/src/index.css`

**State Management**
- React hooks for local component state (useState, useEffect, useCallback)
- TanStack Query (React Query) for potential future API integration
- Custom hooks for business logic encapsulation:
  - `use-favorites`: Manages favorite names with localStorage persistence
  - `use-name-generator`: Handles name generation logic and loading states
  - `use-theme`: Theme switching functionality
  - `use-mobile`: Responsive design breakpoint detection

**Data Layer**
- Static JSON files in `client/src/data/` containing name datasets for each category
- Name data includes metadata (gender, syllables, meaning, origin)
- Client-side filtering and generation using imported JSON data
- No database or API calls - purely browser-based data processing

**Key Features Implementation**
- Name generation with advanced filtering (category, gender, starting letter, syllable count)
- Favorites management using browser localStorage
- **Name Showdown Game**: Interactive tournament to help users choose their favorite name
  - Tournament bracket with automatic round tracking
  - Smooth animations using framer-motion
  - Winner celebration with confetti effects
  - Can be launched with generated results (requires 2+ names) or favorites (requires 2+ favorites)
  - Full mobile-responsive with touch-friendly cards
- Export functionality (TXT and CSV downloads via Blob API)
- Copy-to-clipboard using Navigator Clipboard API with fallback
- Fully responsive design with mobile-first approach

### Backend Architecture

**Server Setup**
- Express.js server configured but minimal - primarily serves the Vite-built frontend
- Vite middleware integration in development mode for HMR
- Static file serving in production from `dist/public`
- No active API routes currently implemented (placeholder structure exists in `server/routes.ts`)

**Storage Interface**
- In-memory storage implementation (`MemStorage` class) as a placeholder
- Storage interface defined for potential future user management
- Currently unused as the app is entirely client-side

**Design Decision**: The backend is intentionally minimal because the application is designed to be privacy-first and client-side only. All name generation, filtering, and data management happens in the browser.

### External Dependencies

**UI & Styling**
- @radix-ui/* components: Accessible, unstyled component primitives
- Tailwind CSS: Utility-first CSS framework
- class-variance-authority & clsx: Conditional class name management
- next-themes: Theme management system
- lucide-react: Icon library
- framer-motion: Animation library for Name Showdown game
- canvas-confetti: Confetti effects for winner celebrations

**Frontend Framework**
- React & React DOM: UI library
- Vite: Build tool and dev server
- wouter: Lightweight routing
- @tanstack/react-query: Data fetching and caching (currently minimal use)

**Forms & Validation**
- react-hook-form: Form state management
- @hookform/resolvers: Form validation resolvers
- zod: Schema validation
- drizzle-zod: Drizzle ORM to Zod schema conversion

**Database (Configured but not actively used)**
- Drizzle ORM: TypeScript ORM for SQL databases
- @neondatabase/serverless: Neon serverless Postgres driver
- PostgreSQL dialect configured via `drizzle.config.ts`
- Schema defined in `shared/schema.ts` with user table structure

**Note**: While Postgres/Drizzle is configured, the current application doesn't use a database. The configuration exists for potential future features like user accounts or cloud-based favorites sync.

**Development Tools**
- TypeScript: Type safety
- ESBuild: Server-side bundling
- @replit/* plugins: Replit-specific development enhancements

**Fonts**
- Google Fonts: Inter (sans-serif) and JetBrains Mono (monospace)