# Master's Degree in Physics of the Universe Website

## Overview

This is a modern, responsive university website for the Master's Degree in Physics of the Universe program at the University of Zaragoza. The application presents comprehensive information about the program including curriculum, admission requirements, faculty, and student support services. It features a fixed left sidebar navigation with multiple content sections, built using React.js with a professional academic design system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui design system for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **State Management**: TanStack Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Database Integration**: Drizzle ORM configured for PostgreSQL with Neon serverless database
- **Development**: Hot module replacement and development middleware via Vite integration
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development

### Design System
- **Component Library**: shadcn/ui with "new-york" style variant
- **Typography**: Inter font family for clean, readable text
- **Color Scheme**: Professional university theme with primary blues and accent colors
- **Layout**: Fixed sidebar navigation with responsive mobile overlay
- **Accessibility**: Built on Radix UI primitives ensuring WCAG compliance

### File Structure
- **Client**: React application in `/client` directory with component-based architecture
- **Server**: Express.js backend in `/server` directory with route registration
- **Shared**: Common TypeScript types and database schema in `/shared` directory
- **Components**: Organized into UI primitives (`/ui`), layout components, and page components

### Development Workflow
- **Type Safety**: Comprehensive TypeScript configuration with strict mode
- **Path Aliases**: Configured for clean imports (`@/`, `@shared/`)
- **Database Migrations**: Drizzle Kit for schema management and migrations
- **Development Server**: Integrated Vite dev server with Express backend proxy

## External Dependencies

### UI and Design
- **Radix UI**: Complete set of accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Modern icon library for consistent iconography
- **shadcn/ui**: Pre-built component library with customizable design tokens

### Database and Backend
- **Neon Database**: Serverless PostgreSQL database for production
- **Drizzle ORM**: Type-safe SQL toolkit and query builder
- **Express.js**: Web framework for API routing and middleware

### Development Tools
- **Vite**: Fast build tool with HMR for development
- **TypeScript**: Static type checking and modern JavaScript features
- **TanStack Query**: Data fetching and caching library
- **Wouter**: Minimalist routing library for React

### Specialized Libraries
- **React Hook Form**: Form handling with validation
- **date-fns**: Date manipulation and formatting utilities
- **class-variance-authority**: Utility for creating variant-based component APIs
- **zod**: Schema validation for type-safe data parsing