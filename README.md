# CampusConnect

A campus event discovery + mapping + food-sharing platform built with React Native, Node.js/Express, and MongoDB.

## Tech Stack

- **Frontend:** React Native (Expo)
- **Backend:** Node.js + Express.js
- **Database:** MongoDB
- **Maps:** React Native Maps
- **Auth:** JWT tokens

## Project Structure

```
CampusConnect/
├── backend/
│   ├── server.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   ├── RSVP.js
│   │   └── FoodPost.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── events.js
│   │   ├── rsvps.js
│   │   └── food.js
│   ├── middleware/
│   │   └── auth.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── app.js
    ├── screens/
    │   ├── LoginScreen.js
    │   ├── HomeScreen.js
    │   ├── MapScreen.js
    │   ├── FoodScreen.js
    │   ├── CreateEventScreen.js
    │   └── EventDetailScreen.js
    ├── components/
    │   └── EventCard.js
    ├── services/
    │   └── api.js
    └── package.json
```

## Getting Started

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB URI
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
# Scan QR code with Expo Go app
```

## Features

✅ Event discovery & RSVP  
✅ Live map of events  
✅ Food sharing/claiming  
✅ User authentication  
✅ Social networking  

## Next Steps

1. Set up MongoDB Atlas (free tier)
2. Update backend .env with MongoDB URI
3. Start backend server
4. Test endpoints with Postman
5. Build and test frontend
