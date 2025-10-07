# Hotel Reservation System

Full-stack MERN hotel booking application.

## Features
- Authentication (JWT)
- Hotel search & filtering
- Booking management
- Reviews & ratings
- Wishlist
- User profile

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Configure MONGO_URI and JWT_SECRET
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

- `/api/auth` - Register, login
- `/api/hotels` - CRUD hotels
- `/api/bookings` - Manage bookings
- `/api/wishlist` - Wishlist operations
- `/api/reviews` - Hotel reviews

## Tech Stack
**Backend:** Node.js, Express, MongoDB, JWT
**Frontend:** React 19, React Router, Axios, Vite
