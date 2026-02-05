# Task Management Backend API

## Description
This project is a backend REST API built using Node.js, Express, and MongoDB.  
It supports user authentication using JWT and provides CRUD operations for tasks.

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## Features
- User Registration
- User Login with JWT Authentication
- Protected Routes using JWT
- Create, Read, Update, Delete (CRUD) Tasks
- User-specific task access
- Proper error handling

## API Endpoints

### Auth APIs
- POST /api/v1/auth/register
- POST /api/v1/auth/login

### Task APIs (Protected)
- POST /api/v1/tasks
- GET /api/v1/tasks
- PUT /api/v1/tasks/:id
- DELETE /api/v1/tasks/:id

## Environment Variables
Create a `.env` file in the root directory with the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## How to Run

1. npm install  
2. Create `.env` file  
3. npm run dev

## Scalability Notes
- Project follows modular architecture (routes, controllers, validators).
- JWT-based stateless authentication supports horizontal scaling.
- Can be extended using Redis for caching and rate limiting.
- Ready for containerization using Docker for deployment.
