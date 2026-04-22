# LifePulse
Full-Stack Authentication & Interactive Questionnaire System

## Overview
LifePulse is a secure, MERN-stack application that features a dynamic 60-question survey distributed across 6 life aspects, protected by robust JWT authentication and password hashing. It uses a custom-designed modern UI featuring dynamic `css-doodle` backgrounds and Recharts for data visualization.

## Technologies
- **Frontend**: React 18, Vite, React Router v6, Axios, Recharts, css-doodle
- **Backend**: Node.js, Express, MongoDB, Mongoose, bcryptjs, jsonwebtoken, express-validator

## Project Structure
This is a monorepo containing:
- `client/`: React application (Frontend)
- `server/`: Node/Express application (Backend)

## Prerequisites
- Node.js installed
- MongoDB installed and running (default: `mongodb://127.0.0.1:27017/lifepulse`)

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd lifepulseapp
   ```

2. **Server Setup:**
   ```bash
   cd server
   npm install
   # Create a .env file based on .env.example
   copy .env.example .env
   npm start
   # Server runs on http://localhost:5000
   ```

3. **Client Setup:**
   ```bash
   cd ../client
   npm install
   npm run dev
   # Client runs on http://localhost:5173
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user (Body: name, email, password)
- `POST /api/auth/login` - Authenticate user & get JWT token (Body: email, password)

### Survey (Protected - Requires "Authorization: Bearer <token>")
- `POST /api/survey/submit` - Save or update user survey responses (Body: answers object)
- `GET /api/survey/me` - Retrieve current user's saved responses

## Features Completed
- Monorepo folder setup.
- JWT authentication, password hashing with bcryptjs (12 salt rounds).
- Protected React routes with a global Context provider.
- Three unique declarative `css-doodle` generative backgrounds.
- 60 unique questionnaire queries spanning 6 life aspects spanning Slider, Range, Emoji-Scale, Image-Choice and MCQ format.
- Interactive survey pagination with automatic state saving.
- Real-time resulting summary mapped via Recharts (Radar / Bar charts).
