# Project Management Dashboard - Frontend

A modern React TypeScript application for managing projects, tasks, tickets, and analytics.

## Features

- **Authentication & Authorization**: Login/Register with role-based access control
- **Project Management**: Create, view, update, and delete projects
- **Task Management**: Full CRUD operations with assignment and status tracking
- **Ticket Resolution**: Users can resolve tasks, moderators can verify/reject
- **Analytics Dashboard**: Comprehensive analytics with charts and statistics
- **User Management**: Admin can manage all users
- **Responsive Design**: Material-UI components with modern UI

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Library**: Material-UI (MUI)
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Charts**: Recharts
- **Form Handling**: React Hook Form
- **Date Handling**: date-fns

## Installation

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (or copy from `.env.example`):
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Project Structure

```
client/
├── src/
│   ├── components/      # React components
│   │   ├── shared/      # Shared components (LoadingSpinner, ProtectedRoute, etc.)
│   │   ├── layout/      # Layout components (Header, Sidebar, Layout)
│   │   └── features/    # Feature-specific components
│   ├── pages/           # Page components
│   ├── services/        # API service functions
│   ├── store/           # Zustand stores
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions
│   ├── types/           # TypeScript type definitions
│   ├── constants/       # Constants and enums
│   ├── App.tsx          # Main app component
│   └── main.tsx         # Entry point
├── public/              # Static assets
├── index.html           # HTML template
├── vite.config.ts       # Vite configuration
└── tsconfig.json        # TypeScript configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features by Role

### Admin
- Full system access
- Manage all users
- View system-wide analytics
- Manage all projects and tasks
- Verify/reject tickets

### Moderator (Project Manager)
- Create and manage their own projects
- Assign tasks to users
- Track project progress
- View project analytics
- Verify/reject tickets

### User
- View assigned tasks
- Update task status
- Resolve tasks (create tickets)
- View own profile

## API Integration

The frontend communicates with the backend API through service functions in `src/services/`. All API calls are handled by:
- Axios instance configured in `src/services/api.ts`
- TanStack Query for data fetching and caching
- Automatic token injection via interceptors

## Environment Variables

- `VITE_API_BASE_URL` - Backend API base URL (default: http://localhost:5000/api)

## Development Notes

- The app uses Vite for fast development and building
- Material-UI provides the component library
- Zustand is used for global state management (authentication)
- TanStack Query handles server state and caching
- TypeScript ensures type safety throughout the application

## License

ISC

