# Google Classroom Clone (Student Version)

## Overview

This is a Google Classroom clone focused on the student experience, built as a visual replica of Google's Classroom interface. The application is a demonstration/prototype that uses static data and simulated functionality to showcase UI/UX design fidelity rather than providing full backend integration. The project implements Material Design principles following Google's specific visual language.

**Primary Purpose**: Visual demonstration of a classroom management interface with static data
**Target User**: Students accessing course materials, assignments, and class communications
**Tech Stack**: React, TypeScript, Vite, TailwindCSS, Wouter (routing)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing (no React Router despite design docs)
- **State Management**: Local component state with React hooks; TanStack Query for data fetching patterns (though currently using static data)
- **UI Components**: Radix UI primitives with custom styling through shadcn/ui component system
- **Styling**: TailwindCSS with custom design tokens matching Google Classroom's Material Design

**Design System Rationale**:
- Chose Radix UI for accessible, unstyled primitives that can be customized to match Google's exact visual specifications
- TailwindCSS provides utility-first styling with custom CSS variables for theming
- Custom CSS variables (`--primary`, `--sidebar-primary`, etc.) enable precise color matching to Google Classroom

**Component Architecture**:
- Page components (`Dashboard`, `ClassPage`) handle routing and layout
- Presentational components (`ClassCard`, `ActivityCard`, `LessonCard`, etc.) are pure, reusable UI elements
- Separation between layout components (`ClassroomHeader`, `ClassroomSidebar`) and content components

### Data Architecture

**Current Implementation**: Static JSON data in `/client/src/data/classData.ts`
- Classes, lessons, activities, chat messages, and student information are hardcoded
- No backend API calls; all data loaded synchronously from local files
- Data structure designed to mirror what a real classroom API might return

**Rationale**: 
- Project requirements specify "no backend real" and "JSON local or estado interno"
- Simplifies deployment and demonstration
- Future-ready structure allows easy migration to API endpoints

**Data Models**:
```typescript
- Class: { id, name, teacher, color, schedule, code }
- Lesson: { id, title, description, content, type }
- Activity: { id, title, description, dueDate, status, grade, maxGrade, postedDate }
- ChatMessage: { id, author, text, timestamp, isTeacher }
- Student: { id, name, avatar, color }
```

### Routing Structure

**Routes** (via Wouter):
- `/` - Dashboard (class overview and recent activities)
- `/class/:id` - Individual class page with tabs (Mural, Aulas, Atividades, Pessoas, Notas)
- `/inscricoes`, `/agenda`, `/pendentes`, `/arquivadas`, `/configuracoes` - Placeholder routes that currently redirect to Dashboard

**Navigation Pattern**:
- Fixed sidebar navigation persists across all pages
- Header bar provides global actions and user profile
- Tab-based navigation within class pages

**Rationale**:
- Wouter chosen over React Router for minimal bundle size
- Simple routing needs don't require React Router's advanced features
- Client-side only routing matches static data architecture

### Backend Architecture

**Server**: Express.js with TypeScript (currently minimal implementation)
- Development mode uses Vite middleware for HMR
- Production mode serves static build files
- Storage interface defined but using in-memory implementation

**Database Schema**: 
- Drizzle ORM configured for PostgreSQL (via `@neondatabase/serverless`)
- Schema defines `users` table with basic authentication fields
- Currently unused as app has no authentication requirement

**Rationale**:
- Backend infrastructure prepared for future enhancement
- Current requirement: "Não é necessário login/autenticação"
- Express provides production-ready static file serving
- Drizzle + PostgreSQL ready for when backend features are needed

**API Structure**: 
- `/api/*` routes reserved but not implemented
- Storage interface (`IStorage`) provides abstraction for future database integration

### Authentication & Authorization

**Current State**: No authentication implemented
**Design Decision**: Per requirements, app loads directly as if student is already logged in
**Future Consideration**: User schema exists in database definition for when auth is needed

## External Dependencies

### UI Component Libraries
- **Radix UI** (`@radix-ui/*` packages): Accessible component primitives (dialogs, dropdowns, tabs, etc.)
- **shadcn/ui**: Component recipes built on Radix UI with TailwindCSS styling
- **Lucide React**: Icon library for Material Design-style icons

### Styling & Design
- **TailwindCSS**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe component variant management
- **clsx** & **tailwind-merge**: Utility for conditional class merging

### Data & State
- **TanStack Query** (`@tanstack/react-query`): Server state management (prepared for future API integration)
- **React Hook Form** (`react-hook-form`): Form state management
- **Zod** (`zod`, `@hookform/resolvers`, `drizzle-zod`): Schema validation

### Routing & Navigation
- **Wouter**: Lightweight routing alternative to React Router

### Backend Services
- **Express**: Node.js web framework
- **Drizzle ORM**: TypeScript ORM for database operations
- **Neon Database** (`@neondatabase/serverless`): Serverless PostgreSQL (configured but not actively used)
- **connect-pg-simple**: PostgreSQL session store for Express (configured)

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the stack
- **ESBuild**: Bundler for production server code
- **PostCSS**: CSS processing (Autoprefixer, TailwindCSS)
- **Replit Plugins**: Development banner, error overlay, cartographer (Replit-specific tooling)

### Fonts & Assets
- **Google Fonts**: Roboto (primary), Architects Daughter, DM Sans, Fira Code, Geist Mono (imported via CDN)
- Material Icons: Referenced in design guidelines for Google Classroom visual parity

### Notable Architectural Decisions

**Why Wouter over React Router**: Smaller bundle size, simpler API sufficient for this app's routing needs

**Why Static Data**: Requirement specified "dados estáticos e apenas funcionalidades simuladas" - focus on UI presentation

**Why Drizzle + PostgreSQL**: Provides type-safe database layer ready for migration from static to dynamic data without major refactoring

**Why TanStack Query**: Though using static data now, Query provides patterns for loading states, caching, and error handling that make future API integration seamless

**Why Component Examples**: The `/components/examples/` directory provides isolated component demonstrations, suggesting this may be used for design system documentation or testing