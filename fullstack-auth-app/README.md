## Course Recommendation System — Fullstack Auth App

This is a minimal full‑stack starter implementing user authentication (signup/login with JWT) and a protected page that shows a simple Course Recommendation System placeholder. Built with:

- Backend: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt
- Frontend: React (Vite), React Router, Axios, Context API

### Folder Structure

```
fullstack-auth-app/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── .env
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── utils/
│       └── generateToken.js
│
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Signup.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Home.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   └── context/
│   │       └── AuthContext.jsx
│   └── public/
│       └── index.html
│
├── .gitignore
```

### Prerequisites

- Node.js 18+
- MongoDB instance (local or hosted e.g., Atlas)

### Setup

1) Backend

```
cd backend
npm install
```

Create `backend/.env`:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/course_reco_auth
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_ORIGIN=http://localhost:5173
```

Run backend:

```
npm run dev
```

2) Frontend

```
cd ../frontend
npm install
npm run dev
```

Open the frontend at `http://localhost:5173`.

### Notes

- The Home page shows a basic recommended courses list derived from a mock profile to illustrate how a protected route works. Replace this with your real recommendation logic and API calls.

### Scripts

- Backend
  - `npm start` — start server
  - `npm run dev` — start with nodemon
- Frontend
  - `npm run dev` — Vite dev server
  - `npm run build` — production build
  - `npm run preview` — preview build

### License

MIT


