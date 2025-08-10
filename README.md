# Feedback Form Application

A modern feedback collection system built with React frontend and Node.js backend.

## Features

- ⭐ Star rating system (1-5 stars)
- 📝 Customer feedback form with validation
- 📊 Admin dashboard to view all submissions
- 🎨 Beautiful UI with shadcn/ui components
- 📱 Responsive design for all devices
- ✅ Form validation with error handling
- 🎉 Success modal after submission

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: Express.js, Node.js
- **UI Components**: shadcn/ui, Radix UI
- **Form Management**: React Hook Form + Zod validation
- **Data Fetching**: TanStack Query
- **Storage**: In-memory (development)

## Free Deployment Options

### Option 1: Vercel (Recommended)
1. Push this code to GitHub
2. Connect your GitHub repo to Vercel
3. Deploy automatically with serverless functions

### Option 2: Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Set up serverless functions for the API

### Option 3: Railway/Render
- Free tier available for full-stack apps
- Supports both frontend and backend

## Local Development

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Open http://localhost:5000

## Usage

- **Submit Feedback**: Fill out the form at `/`
- **View Feedback**: Access admin dashboard at `/admin`
- **Navigation**: Use buttons in top-right to switch between pages

## API Endpoints

- `POST /api/feedback` - Submit new feedback
- `GET /api/feedback` - Get all feedback submissions

## Deployment

The app is configured for easy deployment on free platforms. The serverless function in `/api/feedback.ts` handles all backend operations for platforms like Vercel.

Built with ❤️ using React, Node.js, and modern web technologies.