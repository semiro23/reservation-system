# Quick Start Guide - Hotel Reservation System

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

---

## Step 1: Clone & Setup Backend

```bash
cd /home/kali/Desktop/hreservation/backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
nano .env  # Edit with your settings
```

### Configure `.env` file:
```env
MONGO_URI=mongodb://localhost:27017/hotel-reservation
JWT_SECRET=your-super-secret-jwt-key-change-this
PORT=5000
```

### Seed Database (Optional)
```bash
npm run seed
```

### Start Backend Server
```bash
npm run dev
```

✅ Backend running at `http://localhost:5000`

---

## Step 2: Setup Frontend

Open a **new terminal**:

```bash
cd /home/kali/Desktop/hreservation/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

✅ Frontend running at `http://localhost:5173`

---

## Step 3: Test the Application

### 1. Register a New User
- Navigate to `http://localhost:5173/register`
- Create an account

### 2. Browse Hotels
- After login, you'll see the home page
- Search by location or filter by price

### 3. View Hotel Details
- Click "View Details" on any hotel
- See reviews, amenities, and ratings
- Add to wishlist (heart icon)

### 4. Make a Booking
- Click "Book Now"
- Select dates, guests, and rooms
- Submit booking

### 5. Manage Your Profile
- Click "Profile" in navigation
- View all your bookings
- Edit or cancel bookings
- Write reviews for completed stays

### 6. Admin Features
- Click "Admin" in navigation
- Create, edit, or delete hotels

---

## Default Test Data (if seeded)

The seed script creates sample hotels in various locations. You can:
- Browse these hotels
- Create bookings
- Add to wishlist
- Write reviews

---

## API Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Hotels
```bash
curl http://localhost:5000/api/hotels
```

### Get Hotels by Location
```bash
curl "http://localhost:5000/api/hotels?location=Paris"
```

### Get Hotels by Price Range
```bash
curl "http://localhost:5000/api/hotels?min=50&max=200"
```

---

## Troubleshooting

### Backend won't start
- Check MongoDB is running: `mongod --version`
- Verify `.env` file exists and has correct values
- Check port 5000 is not in use

### Frontend won't start
- Clear node_modules: `rm -rf node_modules && npm install`
- Check port 5173 is not in use
- Verify backend is running

### Can't login
- Check backend console for errors
- Verify MongoDB connection
- Clear browser cookies/localStorage

### CORS errors
- Backend should have CORS enabled (already configured)
- Check backend URL in frontend API config

---

## Project Structure

```
hreservation/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Business logic (5 controllers)
│   ├── middleware/      # Auth middleware
│   ├── models/          # MongoDB schemas (5 models)
│   ├── routes/          # API routes (5 route files)
│   ├── server.js        # Express app entry
│   ├── seed.js          # Database seeder
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components (9 components)
│   │   ├── context/     # Auth context
│   │   ├── pages/       # Page components (7 pages)
│   │   ├── services/    # API services (6 services)
│   │   ├── App.jsx      # Main app with routes
│   │   └── main.jsx     # Entry point
│   └── package.json
│
├── README.md
├── QUICK_START.md       # This file
├── IMPLEMENTATION_SUMMARY.md
└── COMPLETE_FEATURES_LIST.md
```

---

## Available Routes

### Frontend Routes
- `/register` - User registration
- `/login` - User login
- `/` - Home (hotel browsing)
- `/hotel/:id` - Hotel details
- `/wishlist` - User's wishlist
- `/profile` - User profile & bookings
- `/admin/hotels` - Hotel management

### Backend API Routes
- `/api/auth/*` - Authentication
- `/api/hotels/*` - Hotel operations
- `/api/bookings/*` - Booking management
- `/api/wishlist/*` - Wishlist operations
- `/api/reviews/*` - Review system

---

## Next Steps

1. **Customize the UI** - Modify styles in components
2. **Add More Hotels** - Use admin panel or seed script
3. **Test All Features** - Follow the testing checklist
4. **Deploy** - Deploy to Heroku, Vercel, or your preferred platform

---

## Support

For issues or questions:
1. Check `COMPLETE_FEATURES_LIST.md` for feature documentation
2. Review `IMPLEMENTATION_SUMMARY.md` for technical details
3. Check backend console for API errors
4. Check browser console for frontend errors

---

## 🎉 You're All Set!

The application is fully functional with:
✅ User authentication
✅ Hotel browsing & search
✅ Booking management
✅ Wishlist feature
✅ Review system
✅ Admin panel

**Happy coding!** 🚀
