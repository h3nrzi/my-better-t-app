# my-better-t-app

This project was created with [Better-T-Stack](https://github.com/AmanVarshney01/create-better-t-stack), a modern TypeScript stack that combines React, React Router, Express, and more.

## Features

- **TypeScript** - For type safety and improved developer experience
- **React Router** - Declarative routing for React
- **TailwindCSS** - Utility-first CSS for rapid UI development
- **shadcn/ui** - Reusable UI components
- **NestJS** - Progressive Node.js framework for building efficient server-side applications
- **Node.js** - Runtime environment
- **Mongoose** - TypeScript-first ORM
- **MongoDB** - Database engine
- **Turborepo** - Optimized monorepo build system

## Getting Started

First, install the dependencies:

```bash
npm install
```
## Database Setup

This project uses MongoDB with Mongoose.

1. Make sure you have MongoDB set up.
2. Update your `apps/server/.env` file with your MongoDB connection URI.

3. Apply the schema to your database:
```bash
npm run db:push
```


Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to see the web application.
The API is running at [http://localhost:3000](http://localhost:3000).







## Project Structure

```
my-better-t-app/
├── apps/
│   ├── web/         # Frontend application (React + React Router)
│   └── server/      # Backend API (Express)
├── packages/
│   ├── api/         # API layer / business logic
```

## Available Scripts

### Development
- `npm run dev`: Start all applications in development mode
- `npm run dev:web`: Start only the web application
- `npm run dev:server`: Start only the server
- `npm run check-types`: Check TypeScript types across all apps
- `npm run db:push`: Push schema changes to database
- `npm run db:studio`: Open database studio UI

### Production
- `npm run build`: Build all applications

**Backend (NestJS):**
```bash
cd apps/server
npm run build    # Build the server
npm run start    # Start the built server
```

**Frontend (React):**
```bash
cd apps/web
npm run build    # Build the web app
npx serve build/client -l 5173  # Serve the built app
```

## Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set the root directory to `apps/web`
3. Build command: `vercel-build`
4. Output directory: `build/client`
5. Add environment variable: `VITE_API_URL=https://your-render-app.onrender.com`

### Backend (Render)
1. Connect your GitHub repository to Render
2. Set the root directory to `apps/server`
3. Build command: `npm install && npm run build`
4. Start command: `npm run start`
5. Add environment variables:
   - `DATABASE_URL`: Your MongoDB connection string
   - `CORS_ORIGIN`: Your Vercel frontend URL
   - `NODE_ENV`: production
