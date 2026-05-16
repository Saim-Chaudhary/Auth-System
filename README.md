
# Auth System Backend

Simple Node.js/Express authentication API with JWT, MongoDB, and role-based access for admin/user routes.

## Features

- User registration and login
- JWT-based auth middleware
- Protected profile route
- Admin-only route with role middleware

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file (see `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/auth_db
JWT_SECRET=replace_with_strong_secret
```

3. Start the server:

```bash
npm run dev
```

## Scripts

- `npm run dev` - start server with nodemon
- `npm start` - start server with nodemon

## API

Base URL: `/api/auth`

- `POST /register` - register a new user
- `POST /login` - login and receive a JWT
- `GET /profile` - protected route (requires `Authorization: Bearer <token>`)
- `GET /admin` - admin-only route (requires auth + admin role)

## Project Structure

```
auth-system-backend
├─ .env
├─ .env.example
├─ .gitignore
├─ package-lock.json
├─ package.json
├─ server.js
└─ src
   ├─ config
   │  └─ db.js
   ├─ controllers
   │  └─ authController.js
   ├─ middleware
   │  ├─ authMiddleware.js
   │  └─ roleMiddleware.js
   ├─ models
   │  └─ User.js
   ├─ routes
   │  └─ authRoutes.js
   └─ utils
      └─ generateToken.js
```