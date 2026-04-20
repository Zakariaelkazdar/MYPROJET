# Laravel + React Full-Stack Project

A modern full-stack web application combining Laravel API backend with React Vite frontend, using Inertia.js with TypeScript for a seamless server-driven UI experience.

## Prerequisites

- PHP 8.2 or higher
- Node.js 18 or higher  
- Composer
- npm

## Project Structure

```
├── backend/          # Laravel API + Inertia.js server
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── resources/     # Blade templates and TypeScript components
│   ├── routes/
│   ├── storage/
│   ├── public/
│   └── vendor/
├── frontend/         # React SPA (TypeScript + Vite)
│   ├── src/
│   ├── public/
│   └── package.json
└── .github/          # Project configuration


## Quick Start

### 1. Backend Setup

```bash
cd backend

# Install dependencies
composer install

# Set up environment
cp .env.example .env
php artisan key:generate

# Run database migrations
php artisan migrate

# Start the server (port 8000)
php artisan serve
```

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server (port 5173)
npm run dev
```

Visit `http://localhost:8000` in your browser

## Features

- **Inertia.js**: Server-driven UI with modern JavaScript (TypeScript + React)
- **Laravel 12**: Latest PHP framework with modern features
- **React 18**: Modern frontend with TypeScript support
- **Vite**: Lightning-fast build tool and dev server
- **Authentication**: Built-in Laravel authentication with Inertia
- **Database**: SQLite by default (easily configurable to MySQL, PostgreSQL, etc.)
- **Testing**: PHPUnit for backend, configured for React components

## Authentication Flow

With Inertia.js, authentication is handled server-side:

1. User submits login form via React component
2. Laravel validates credentials and logs in user
3. Inertia returns the authenticated user data to React
4. React component receives user data and updates state
5. Protected pages automatically redirect unauthenticated users to login

## Available Pages

- `/login` - User login page
- `/register` - User registration page  
- `/dashboard` - Protected dashboard (redirects to login if not authenticated)
- `/profile` - User profile management

## Development

### Run Both Servers

The application requires both servers running simultaneously:

**Terminal 1 - Backend:**
```bash
cd backend
php artisan serve
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The development server automatically handles HMR (Hot Module Replacement) for React components.

### Build for Production

**Backend:**
```bash
cd backend
php artisan optimize
```

**Frontend:**
```bash
cd frontend
npm run build
```

This generates an optimized build in `frontend/dist/`

## Environment Variables

### Backend (.env)
- `APP_NAME` - Application name
- `APP_ENV` - Environment (local, production)
- `APP_KEY` - Application encryption key (generated automatically)
- `APP_DEBUG` - Debug mode (use `false` in production)
- `APP_URL` - Application URL
- `DB_CONNECTION` - Database type (sqlite, mysql, pgsql)
- `DB_DATABASE` - Database file or name
- `MAIL_MAILER` - Mail driver for notifications

### Frontend
Uses Vite environment variables in `.env.local` (not included in git)

## Project Structure Explanation

**app/** - Application code (Models, Controllers, Middleware)
**resources/js/** - React TypeScript components
**resources/views/** - Blade templates (used with Inertia)
**routes/web.php** - Web routes (used by Inertia for server-side routing)
**database/migrations/** - Database schema definitions
**database/seeders/** - Sample data generators

## Troubleshooting

- **Port 8000 already in use**: Change to another port with `php artisan serve --port=8001`
- **Port 5173 already in use**: Vite will automatically use the next available port
- **Database errors**: Ensure `database/database.sqlite` exists and migrations have run
- **React component not updating**: Check that both dev servers are running
- **Authentication issues**: Verify database migrations completed successfully

## Getting Help

- [Laravel Documentation](https://laravel.com/docs)
- [Inertia.js Documentation](https://inertiajs.com)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Laravel Migrations](https://laravel.com/docs/migrations)
