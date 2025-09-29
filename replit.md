# Overview

This is a full-stack React application for RAC (Rajiv Aggarwal & Co.), a construction company specializing in concrete products. The application serves as a company website featuring sections for company information, services, plant & machinery, and a contact form. The project uses a modern web development stack with React frontend, Express backend, and PostgreSQL database integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system using CSS variables
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation through @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development Server**: Custom Vite integration for development with HMR support
- **API Structure**: RESTful API with a single contact form endpoint (`/api/contact`)
- **Error Handling**: Centralized error middleware with structured error responses
- **Request Logging**: Custom middleware for API request/response logging

## Data Storage Solutions
- **Database**: PostgreSQL configured through environment variables
- **ORM**: Drizzle ORM with TypeScript-first approach
- **Schema Management**: Centralized schema definition in `shared/schema.ts`
- **Migrations**: Drizzle Kit for database migrations stored in `./migrations`
- **Development Storage**: In-memory storage implementation for development/testing
- **Session Management**: PostgreSQL session store using connect-pg-simple

## Authentication and Authorization
- **User Schema**: Basic user model with username/password fields
- **Storage Interface**: Abstracted storage interface supporting multiple backends
- **Session Storage**: PostgreSQL-backed session storage for production
- **Development Mode**: Memory-based storage for development environment

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL through @neondatabase/serverless
- **Connection**: Environment-based DATABASE_URL configuration
- **Session Store**: connect-pg-simple for PostgreSQL session management

## UI and Styling
- **Component Library**: Radix UI primitives for accessible components
- **Icons**: Lucide React icon library
- **Fonts**: Google Fonts integration (Inter, DM Sans, Fira Code, Geist Mono)
- **Styling Utilities**: class-variance-authority and clsx for conditional styling

## Development Tools
- **Build System**: Vite with React plugin and custom error overlay
- **Replit Integration**: @replit/vite-plugin-cartographer and dev-banner for Replit environment
- **TypeScript**: Full TypeScript support with strict configuration
- **Code Quality**: ESModules with bundler module resolution

## Validation and Forms
- **Schema Validation**: Zod for runtime type checking
- **Form Validation**: @hookform/resolvers for React Hook Form integration
- **Database Validation**: drizzle-zod for database schema validation

## Utility Libraries
- **Date Handling**: date-fns for date manipulation
- **Carousel**: embla-carousel-react for image carousels
- **Command Interface**: cmdk for command palette functionality
- **Utility Functions**: nanoid for unique ID generation