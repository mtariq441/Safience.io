# Overview

This is a full-stack web application for Safience, a security technology company that provides identity management, threat detection, and victim protection services. The application serves as both a company website and a platform for managing security-related data and services. It features a modern React frontend with a Node.js/Express backend, built with TypeScript for type safety throughout the stack.

The application includes company information pages, product showcases, a blog system, contact forms, and real-time statistics dashboards. It's designed for law enforcement agencies, security professionals, and organizations requiring advanced identity verification and threat assessment capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with React using Vite as the build tool and bundler. It follows a component-based architecture with TypeScript for type safety. The UI is constructed using shadcn/ui components built on top of Radix UI primitives, providing accessible and customizable interface elements.

**Key Design Decisions:**
- **Component Library**: Uses shadcn/ui for consistent, accessible UI components
- **Styling**: Tailwind CSS with CSS variables for theming and design tokens
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation

## Backend Architecture
The backend uses Express.js with TypeScript, following a RESTful API design pattern. The server handles API routes, static file serving, and integrates with Vite for development hot reloading.

**Key Design Decisions:**
- **API Design**: RESTful endpoints for blogs, contacts, statistics, and partners
- **Data Layer**: Storage abstraction with in-memory implementation (designed for easy database integration)
- **Validation**: Zod schemas shared between frontend and backend for consistent data validation
- **Development**: Vite integration for seamless development experience with HMR

## Data Storage Solutions
The application uses Drizzle ORM with PostgreSQL as the database solution. The schema defines tables for users, blog posts, contact submissions, crime statistics, and partner information.

**Key Design Decisions:**
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Database**: PostgreSQL for robust relational data storage
- **Schema Management**: Shared TypeScript schemas between client and server
- **Storage Pattern**: Repository pattern with interface abstraction for easy testing and swapping implementations

## Authentication and Authorization
The current implementation includes user schema and session management infrastructure, though authentication flows are not fully implemented in the visible codebase.

**Design Considerations:**
- User table with username/password fields
- Session storage configuration with connect-pg-simple
- Prepared for role-based access control implementation

# External Dependencies

## Database and ORM
- **Neon Database**: Cloud PostgreSQL database service (`@neondatabase/serverless`)
- **Drizzle ORM**: Type-safe ORM for database operations (`drizzle-orm`, `drizzle-kit`)
- **PostgreSQL Session Store**: Session management (`connect-pg-simple`)

## Frontend Libraries
- **UI Components**: Radix UI primitives for accessible components (`@radix-ui/*`)
- **Data Fetching**: TanStack Query for server state management (`@tanstack/react-query`)
- **Form Management**: React Hook Form with Zod resolvers (`react-hook-form`, `@hookform/resolvers`)
- **Styling**: Tailwind CSS with utility classes and custom CSS variables
- **Icons**: Font Awesome and Lucide React icons
- **Routing**: Wouter for lightweight routing

## Development and Build Tools
- **Build Tool**: Vite with React plugin and TypeScript support
- **Development**: Replit-specific plugins for development environment integration
- **Code Quality**: TypeScript for type safety across the entire stack
- **Bundling**: ESBuild for server-side bundling in production

## Validation and Utilities
- **Schema Validation**: Zod for runtime type checking and validation (`zod`, `drizzle-zod`)
- **Utility Libraries**: Class variance authority for component variants, clsx for conditional classes
- **Date Handling**: date-fns for date manipulation and formatting

## Third-party Integrations
The application is structured to support various external integrations for identity verification, threat detection, and law enforcement database access, though specific API integrations are not visible in the current codebase.