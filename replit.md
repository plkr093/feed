# Overview

This is a full-stack feedback collection application built with React frontend and Express.js backend. The app provides a clean, user-friendly interface for collecting customer feedback with star ratings, contact information, and optional comments. It uses a modern tech stack with shadcn/ui components for a polished user experience and includes form validation, success modals, and toast notifications.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React SPA**: Built with Vite for fast development and building
- **UI Framework**: shadcn/ui components with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: React Hook Form for form handling with Zod validation
- **Data Fetching**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite with TypeScript support

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **API Design**: RESTful endpoints for feedback operations (POST /api/feedback, GET /api/feedback)
- **Database Layer**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Validation**: Zod schemas shared between frontend and backend
- **Development**: Hot reload with Vite integration for full-stack development

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema**: Two main tables - users (authentication ready) and feedback (ratings, comments, timestamps)
- **Connection**: Neon Database serverless PostgreSQL
- **Migrations**: Drizzle Kit for database schema management
- **Fallback**: In-memory storage implementation for development/testing

## Key Design Decisions
- **Monorepo Structure**: Client, server, and shared code in organized directories
- **Type Safety**: End-to-end TypeScript with shared schemas via Zod
- **Component Architecture**: Composable UI components following shadcn patterns
- **Form Validation**: Client and server-side validation using shared schemas
- **Error Handling**: Comprehensive error boundaries and user-friendly error messages
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe SQL query builder and ORM
- **express**: Web application framework for Node.js
- **react**: Frontend library with TypeScript support
- **vite**: Frontend build tool and development server
- **@vercel/node**: Vercel serverless function runtime for deployment

## UI and Styling
- **@radix-ui/react-***: Accessible component primitives (dialog, toast, form elements)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **lucide-react**: Icon library for consistent iconography
- **date-fns**: Date formatting for feedback timestamps

## Form and Data Management
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Zod integration for form validation
- **@tanstack/react-query**: Server state management and caching
- **zod**: Schema validation library
- **drizzle-zod**: Integration between Drizzle and Zod schemas

## Development Tools
- **typescript**: Static type checking
- **@types/node**: Node.js type definitions
- **drizzle-kit**: Database migrations and introspection
- **esbuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution for development server

# Deployment Configuration

## Free Hosting Options
- **Vercel**: Configured with `vercel.json` and serverless API functions
- **Netlify**: Alternative free hosting platform
- **Railway/Render**: Full-stack hosting options

## Deployment Status
- Project exported to user's local E: drive
- Ready for deployment with Vercel serverless configuration
- All necessary files prepared for free hosting platforms