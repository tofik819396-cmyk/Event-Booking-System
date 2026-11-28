# EventX – Event Booking System

EventX is a full-stack MERN-based event booking platform where users can explore events, create accounts, log in securely, book tickets, and manage their bookings.

## Live Demo

- **Frontend:** https://eventx-frontend-seven.vercel.app/
- **Backend:** https://eventx-backend-uqmk.onrender.com

## Features

### User Features
- User registration and login
- JWT-based authentication
- Browse and search events
- View event details
- Book event tickets
- View personal bookings
- Cancel bookings

### Admin Features
- Admin dashboard
- Create new events
- Update existing events
- Delete events
- Role-based authorization

## Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud Database |
| Express.js | Backend Framework |
| React.js | Frontend |
| Node.js | Server Runtime |
| Mongoose | MongoDB ODM |
| JWT | Authentication |
| CSS | Styling |
| Vercel | Frontend Deployment |
| Render | Backend Deployment |

## Project Structure

```text
Event-Booking-System/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Event-Booking-System
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your GitHub repository URL.

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Database

The project uses MongoDB Atlas for cloud database storage.

Main collections:
- users
- events
- bookings

## Deployment

- Frontend hosted on Vercel.
- Backend hosted on Render.
- Database hosted on MongoDB Atlas.

## Testing

The following production workflows were tested:

- User registration and login
- Event listing
- Event booking
- My Bookings
- Booking record storage in MongoDB Atlas

## Author

**Project:** EventX – Event Booking System  
**Project Type:** Full-Stack Web Development Capstone
