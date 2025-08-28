# Overview

This is a full-stack web application built as a portfolio website for a Korean developer named 강호준 (Kang Hojun). The application showcases modern web development practices with a React frontend and Express.js backend, featuring a clean, responsive design with multiple sections including hero, about, skills, portfolio, and contact areas.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with React and TypeScript, using a component-based architecture with the following key design decisions:

- **UI Framework**: Uses Radix UI components with shadcn/ui for a consistent design system
- **Styling**: Tailwind CSS for utility-first styling with CSS variables for theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (@tanstack/react-query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe forms
- **Build Tool**: Vite for fast development and optimized builds

The application follows a page-component structure where each major section (hero, about, skills, portfolio, contact) is organized as separate components, promoting modularity and maintainability.

## Backend Architecture
The backend uses a minimal Express.js setup with the following characteristics:

- **Framework**: Express.js with TypeScript for type safety
- **Storage Pattern**: Abstract storage interface (IStorage) with in-memory implementation, allowing easy swapping to database storage
- **Route Organization**: Centralized route registration in `/api` namespace
- **Development Setup**: Hot reloading with TSX for rapid development

## Database Design
The application uses Drizzle ORM with PostgreSQL for data persistence:

- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured via Neon serverless)
- **Schema**: User table with username/password fields and UUID primary keys
- **Migrations**: Drizzle Kit for schema management and migrations

## Development Environment
The project is configured for development on Replit with:

- **Monorepo Structure**: Client and server code in separate directories with shared schema
- **Build Process**: Vite for frontend, esbuild for backend bundling
- **Type Safety**: Strict TypeScript configuration across all packages
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

# External Dependencies

## Frontend Libraries
- **UI Components**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS with autoprefixer and PostCSS
- **State Management**: TanStack React Query for server state
- **Forms**: React Hook Form with Hookform Resolvers
- **Validation**: Zod for runtime type validation
- **Routing**: Wouter for lightweight routing
- **Icons**: Lucide React for icons
- **Utilities**: clsx and class-variance-authority for conditional styling

## Backend Dependencies
- **Web Framework**: Express.js for server setup
- **Database**: Drizzle ORM with Neon Database serverless PostgreSQL
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Development**: TSX for TypeScript execution
- **Utilities**: date-fns for date manipulation, nanoid for ID generation

## Development Tools
- **Build Tools**: Vite with React plugin, esbuild for production builds
- **Replit Integration**: Vite plugins for runtime error overlay and cartographer
- **Font Loading**: Google Fonts integration for Inter, DM Sans, Fira Code, and Geist Mono

## Database Service
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Environment**: DATABASE_URL environment variable for connection string