# Marriott Auth — Authentication & Authorization

Complete authentication and authorization module for the Marriott project.
Contains both frontend (React) and backend (Node.js) in one folder.

---

## Project Structure

```
Marriott_auth/
├── client/                        → React Frontend (port 5174)
│   └── src/
│       ├── App.tsx                → Routing + Protected Routes
│       ├── pages/
│       │   ├── LandingPage.tsx    → Main page with Sign In popup
│       │   └── admin/
│       │       ├── AdminLayout.tsx    → Sidebar + Top bar
│       │       ├── AdminDashboard.tsx → Stats + Recent bookings
│       │       ├── AdminHotels.tsx    → Hotel management
│       │       ├── AdminBookings.tsx  → Booking management
│       │       └── AdminUsers.tsx     → User management
│       └── services/
│           └── authService.ts     → API calls to backend
│
└── server/                        → Node.js Backend (port 4000)
    └── src/
        ├── index.ts               → Express server entry point
        ├── config.ts              → Environment variables
        ├── models/User.ts         → User schema (name, email, role)
        ├── utils/jwt.ts           → JWT generate & validate
        ├── middleware/
        │   └── authMiddleware.ts  → Protect routes by role
        ├── services/
        │   └── authService.ts     → Login & register logic
        ├── routes/
        │   └── authRoutes.ts      → All auth endpoints
        └── scripts/
            └── seedAdmin.ts       → Create admin in database
```

---

## How to Run

### Step 1 — Start Backend (Terminal 1)
```bash
cd server
npm install
npm run dev
```
Backend runs on: `http://localhost:4000`

### Step 2 — Create Admin in Database (Terminal 2, run only ONCE)
```bash
cd server
npm run seed:admin
```

You should see:
```
✅ Admin created successfully!
   Email   : aditya2026@gmail.com
   Password: helloworld
   Role    : admin
```

### Step 3 — Start Frontend (Terminal 3)
```bash
cd client
npm install
npm run dev
```
Frontend runs on: `http://localhost:5174`

---

## Complete Flow

### Admin Login
```
1. Open http://localhost:5174
2. Click "Sign In" button (top right)
3. Login popup appears
4. Enter admin credentials
5. Backend checks MongoDB → returns token + role = "admin"
6. Frontend reads role = admin
7. Redirects to → /admin/dashboard
```

### Normal User Login
```
1. Open http://localhost:5174
2. Click "Sign In" button
3. Login popup appears
4. Enter user credentials
5. Backend returns token + role = "user"
6. Popup closes → stays on landing page
7. Booking features unlocked
```

### Normal User Register
```
1. Click "Sign In" → then "Sign Up"
2. Enter name, email, password
3. Account created with role = "user" automatically
4. Redirected back to landing page
5. Booking features unlocked
```

### Logout
```
1. Click "Sign Out" in navbar or admin sidebar
2. Token deleted from localStorage
3. Redirected to landing page
4. No backend call needed
```

---

## Pages

| Route | Page | Who Can Access |
|---|---|---|
| `/` | Landing Page | Everyone |
| `/admin/dashboard` | Admin Dashboard | Admin only |
| `/admin/hotels` | Hotel Management | Admin only |
| `/admin/bookings` | Booking Management | Admin only |
| `/admin/users` | User Management | Admin only |

---

## Backend Endpoints

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/auth/register` | Register new user (role = user) | No |
| POST | `/auth/login` | Login → returns token + role | No |
| GET | `/auth/me` | Get current logged in user | Yes (any role) |
| GET | `/auth/admin-check` | Verify admin access | Yes (admin only) |
| GET | `/health` | Check if server is running | No |

---

## Request & Response Examples

### POST /auth/register
**Send:**
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "password": "12345678"
}
```
**Get back:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": "64f1a2b3...",
    "name": "Rahul Sharma",
    "email": "rahul@example.com",
    "role": "user"
  }
}
```

### POST /auth/login
**Send:**
```json
{
  "email": "aditya2026@gmail.com",
  "password": "helloworld"
}
```
**Get back:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": "64f1a2b3...",
    "name": "Aditya Kumar",
    "email": "aditya2026@gmail.com",
    "role": "admin"
  }
}
```

---

## Test Credentials

| Role | Email | Password |
|---|---|---|
| Admin | aditya2026@gmail.com | helloworld |
| User | Register at /register | your choice |

---

## Authorization — How Routes Are Protected

### Frontend (client/src/App.tsx)
```
/admin/* routes → ProtectedAdmin component checks:
  1. Is user logged in? (token in localStorage)
  2. Is role = "admin"?
  If both yes → show admin page
  If no → redirect to /
```

### Backend (server/src/middleware/authMiddleware.ts)
```
requireAuth   → checks JWT token in Authorization header
requireAdmin  → checks role = "admin" in token
```

---

## Database

- **MongoDB Database:** `marriott_auth`
- **Collection:** `users`

User document structure:
```json
{
  "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
  "name": "Aditya Kumar",
  "email": "aditya2026@gmail.com",
  "passwordHash": "$2b$10$...",
  "role": "admin",
  "createdAt": "2026-06-01T10:00:00.000Z",
  "updatedAt": "2026-06-01T10:00:00.000Z"
}
```

> Password is always hashed using bcrypt — never stored as plain text.

---

## For Teammates

### How to Use JWT Token
After login, token is saved in `localStorage` as `token`.
For any protected backend route, send it in the header:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

### Token Contains
```json
{
  "sub": "user_id",
  "email": "user@example.com",
  "role": "admin",
  "iat": 1234567890,
  "exp": 1234567890
}
```

### CORS
Backend allows requests from: `http://localhost:5174`
If your service runs on a different port, update `server/src/index.ts`:
```ts
app.use(cors({ origin: 'http://localhost:YOUR_PORT' }))
```

### JWT Secret
Must be the **same** across all services:
```
JWT_SECRET=marriott_super_secret_key_2026_minimum_32_chars
```

---

## Admin Portal Data

Currently showing **sample/mock data** for:
- Hotels list
- Bookings list
- Users list
- Dashboard stats

Real data will come from:

| Section | Endpoint | Teammate |
|---|---|---|
| Hotels | `GET /hotels` | Hotel service teammate |
| Bookings | `GET /bookings` | Booking service teammate |
| Users | `GET /users` | Backend teammate |

Each admin page has a `TODO` comment at the top showing where to replace mock data with real API calls.
