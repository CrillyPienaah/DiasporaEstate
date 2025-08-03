# E. Wells Realty - Real Estate Investment Platform

## Overview

E. Wells Realty is a full-stack web application designed for the African diaspora community to invest in real estate properties. The platform provides a comprehensive investment experience with property browsing, portfolio tracking, investment management, and community features. Built as a modern single-page application with a REST API backend, it focuses on making real estate investment accessible and transparent for its target audience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript running on Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing with pages for home, dashboard, and properties
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **UI Framework**: Tailwind CSS with shadcn/ui component library providing a consistent design system
- **Component Structure**: Modular component architecture with reusable UI components, page components, and feature-specific components

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript with ESM modules for type safety and modern JavaScript features
- **API Design**: RESTful endpoints following standard HTTP methods for CRUD operations
- **Development Setup**: Hot reloading with Vite integration and comprehensive error handling middleware
- **Data Storage**: In-memory storage implementation with interface-based design for easy database integration

### Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Schema**: Comprehensive schema including users, properties, investments, portfolio metrics, and platform statistics
- **Migration System**: Drizzle Kit for database schema migrations and version control
- **Connection**: Configured for Neon Database (serverless PostgreSQL) with connection pooling

### Styling and UI System
- **Design System**: shadcn/ui with "new-york" style variant and neutral color scheme
- **CSS Framework**: Tailwind CSS with custom CSS variables for theme consistency
- **Responsive Design**: Mobile-first approach with breakpoint-based responsive components
- **Component Library**: Extensive UI component collection including forms, navigation, data display, and feedback components

### Development and Build System
- **Build Tool**: Vite for frontend bundling with React plugin and development server
- **TypeScript**: Strict configuration with path mapping for clean imports (@/, @shared/)
- **Code Quality**: ESM modules throughout with proper import/export patterns
- **Development Experience**: Hot module replacement, runtime error overlay, and replit-specific development tools

## External Dependencies

### Database and ORM
- **Neon Database**: Serverless PostgreSQL database for production deployment
- **Drizzle ORM**: Type-safe database operations with schema validation
- **Drizzle Kit**: Database migration and schema management tools

### UI and Styling
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Modern icon library with consistent design language
- **Class Variance Authority**: For creating type-safe component variants

### Development and Analytics
- **TanStack Query**: Server state management and data fetching
- **React Hook Form**: Form handling with validation support
- **Zod**: Runtime type validation and schema validation
- **Google Analytics**: User analytics and tracking (configurable via environment variables)

### Build and Development Tools
- **Vite**: Fast build tool with hot module replacement
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment integration with cartographer and runtime error handling