# Overview

This is a full-stack web application for supplier management built with modern web technologies. The application provides a comprehensive interface for managing supplier information including creating, reading, updating, and deleting supplier records. It features a React-based frontend with a clean, responsive UI using shadcn/ui components, and an Express.js backend with TypeScript support.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod schema validation

## Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for REST API endpoints
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Validation**: Zod for runtime type checking and validation
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development

## Data Storage Solutions
- **Primary Database**: PostgreSQL configured through Neon Database serverless driver
- **ORM**: Drizzle ORM with TypeScript-first approach
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for rapid prototyping

## API Design
- **Architecture Pattern**: RESTful API design
- **Endpoints**: CRUD operations for suppliers with search and filtering capabilities
- **Data Validation**: Zod schemas shared between frontend and backend
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Request/Response Flow**: JSON-based communication with type safety

## Development Workflow
- **Monorepo Structure**: Client and server code in separate directories with shared schema
- **Hot Reloading**: Vite dev server with Express middleware integration
- **Type Safety**: End-to-end TypeScript with shared types and schemas
- **Path Aliases**: Configured aliases for clean imports (@/, @shared/, etc.)

## Key Architectural Decisions

### Component Architecture
The frontend uses a component-based architecture with shadcn/ui providing a consistent design system. Components are organized into reusable UI primitives and feature-specific components like modals and forms.

### State Management Strategy
TanStack Query handles all server state management, providing caching, background updates, and optimistic updates. Local component state is managed with React hooks for UI-specific concerns.

### Type Safety Implementation
Shared Zod schemas ensure type safety across the full stack. The same schema definitions are used for database models, API validation, and frontend form validation.

### Storage Abstraction
The storage layer uses an interface-based design allowing for easy switching between in-memory storage (development) and database storage (production) without changing business logic.

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database provider
- **Connection**: Environment-based DATABASE_URL configuration

## UI Component Libraries
- **Radix UI**: Headless UI primitives for accessibility and functionality
- **Lucide React**: Icon library for consistent iconography
- **Tailwind CSS**: Utility-first CSS framework

## Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Static type checking
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

## Runtime Libraries
- **TanStack Query**: Server state management and data fetching
- **React Hook Form**: Form state management and validation
- **Wouter**: Lightweight routing library
- **Date-fns**: Date manipulation utilities
- **Drizzle ORM**: TypeScript-first ORM for PostgreSQL

## Validation and Schemas
- **Zod**: Runtime type validation and schema definition
- **Drizzle-Zod**: Integration between Drizzle ORM and Zod schemas

## Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions (configured but not actively used in current implementation)