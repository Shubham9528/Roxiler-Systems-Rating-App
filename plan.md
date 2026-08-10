# Store Rating Platform — Implementation Plan

A full-stack web application where users can submit ratings (1–5) for stores. Supports three roles: **System Administrator**, **Normal User**, and **Store Owner**, each with distinct functionality.

## Tech Stack

| Layer        | Technology                                                 |
| :----------- | :--------------------------------------------------------- |
| **Frontend** | React 19 + JavaScript (JSX) + Vite + Tailwind CSS v4       |
| **Backend**  | Express.js                                                 |
| **Database** | PostgreSQL                                                 |
| **Auth**     | JWT (access + refresh tokens), bcrypt for password hashing |
| **Routing**  | React Router v7                                            |

---

## Open Questions

> **Database hosting**: Do you have a PostgreSQL instance running locally, or should I provide Docker Compose setup for it?

> **Seeding**: The System Administrator cannot sign up — they must be seeded. I'll create a seed script to add a default admin (`admin@roxiler.com` / `Admin@123`). Is that acceptable?

> **Store Owners**: Store Owners cannot sign up either (per the spec). Only the admin can create stores and assign owners. Confirm this interpretation is correct.

---

## Database Schema

### Tables

#### 1. `users`

| Column       | Type         | Constraints                                  |
| :----------- | :----------- | :------------------------------------------- |
| `id`         | SERIAL       | PRIMARY KEY                                  |
| `name`       | VARCHAR(60)  | NOT NULL, MIN 20 chars (app-level)           |
| `email`      | VARCHAR(255) | NOT NULL, UNIQUE                             |
| `password`   | VARCHAR(255) | NOT NULL (hashed)                            |
| `address`    | TEXT         | MAX 400 chars (app-level)                    |
| `role`       | VARCHAR(20)  | NOT NULL, CHECK (admin / user / store_owner) |
| `created_at` | TIMESTAMP    | DEFAULT NOW()                                |
| `updated_at` | TIMESTAMP    | DEFAULT NOW()                                |

#### 2. `stores`

| Column       | Type         | Constraints             |
| :----------- | :----------- | :---------------------- |
| `id`         | SERIAL       | PRIMARY KEY             |
| `name`       | VARCHAR(60)  | NOT NULL                |
| `email`      | VARCHAR(255) | NOT NULL, UNIQUE        |
| `address`    | TEXT         |                         |
| `owner_id`   | INTEGER      | FOREIGN KEY → users(id) |
| `created_at` | TIMESTAMP    | DEFAULT NOW()           |
| `updated_at` | TIMESTAMP    | DEFAULT NOW()           |

#### 3. `ratings`

| Column       | Type      | Constraints                        |
| :----------- | :-------- | :--------------------------------- |
| `id`         | SERIAL    | PRIMARY KEY                        |
| `user_id`    | INTEGER   | FOREIGN KEY → users(id), NOT NULL  |
| `store_id`   | INTEGER   | FOREIGN KEY → stores(id), NOT NULL |
| `rating`     | INTEGER   | NOT NULL, CHECK (1–5)              |
| `created_at` | TIMESTAMP | DEFAULT NOW()                      |
| `updated_at` | TIMESTAMP | DEFAULT NOW()                      |

**Indexes & Constraints:**

- `UNIQUE(user_id, store_id)` on `ratings` — one rating per user per store
- Index on `users.email`, `users.name`
- Index on `stores.email`, `stores.name`

### Entity Relationship

```
USERS (1) ──── owns ────▶ (0..N) STORES
USERS (1) ──── submits ──▶ (0..N) RATINGS
STORES (1) ── receives ──▶ (0..N) RATINGS
```

---

## Backend — File Structure

```
backend/
├── config/
│   ├── db.js                       # PostgreSQL pool connection
│   └── init.sql                    # Database schema (CREATE TABLEs + indexes)
├── controllers/
│   ├── auth.controller.js          # Signup, login, password update
│   ├── admin.controller.js         # Admin CRUD + dashboard
│   ├── store.controller.js         # Store listing, search, ratings
│   └── store_owner.controller.js   # Owner dashboard
├── middleware/
│   ├── auth.js                     # JWT verify + role authorization
│   └── validate.js                 # Express-validator rules
├── routes/
│   ├── auth.routes.js
│   ├── admin.routes.js
│   ├── store.routes.js
│   └── store_owner.routes.js
├── seed.js                         # DB init + admin seeding
├── server.js                       # Express entry point
├── package.json
└── .env
```

---

## API Endpoints

### Auth Routes (`/api/auth`)

| Method | Endpoint    | Description                    | Access        |
| :----- | :---------- | :----------------------------- | :------------ |
| POST   | `/signup`   | Register new user (role: user) | Public        |
| POST   | `/login`    | Login (all roles)              | Public        |
| PUT    | `/password` | Update password                | Authenticated |

### Admin Routes (`/api/admin`) — Admin only

| Method | Endpoint     | Description                            |
| :----- | :----------- | :------------------------------------- |
| GET    | `/dashboard` | Stats: total users, stores, ratings    |
| POST   | `/users`     | Create user (any role)                 |
| GET    | `/users`     | List users with filter/sort/pagination |
| GET    | `/users/:id` | User details (+ rating if store_owner) |
| POST   | `/stores`    | Create store + assign owner            |
| GET    | `/stores`    | List stores with filter/sort           |

### Store Routes (`/api/stores`) — Authenticated users

| Method | Endpoint      | Description                              |
| :----- | :------------ | :--------------------------------------- |
| GET    | `/`           | List all stores (search by name/address) |
| GET    | `/:id`        | Store details + user's own rating        |
| POST   | `/:id/rating` | Submit rating (1–5)                      |
| PUT    | `/:id/rating` | Modify existing rating                   |

### Owner Routes (`/api/store_owner`) — Store owners only

| Method | Endpoint     | Description                     |
| :----- | :----------- | :------------------------------ |
| GET    | `/dashboard` | Average rating + list of raters |

---

## Frontend — File Structure

```
frontend/src/
├── main.jsx                          # Entry point with BrowserRouter
├── App.jsx                           # Routes + ProtectedRoute wrappers
├── index.css                         # Tailwind + global styles
├── context/
│   └── AuthContext.jsx               # Auth state, login/logout/signup
├── utils/
│   ├── api.js                        # Axios instance + JWT interceptor
│   └── validators.js                 # Client-side validation functions
├── components/
│   ├── ProtectedRoute.jsx            # Route guard by role
│   ├── StarRating.jsx                # Interactive 1–5 star input
│   └── Modal.jsx                     # Reusable modal with backdrop
├── pages/
│   ├── LandingPage.jsx               # Public home / landing page
│   ├── LoginPage.jsx                 # Single login (all roles)
│   ├── SignupPage.jsx                # Normal user registration
│   └── dashboard/
│       ├── admin/
│       │   ├── AdminDashboard.jsx        # Admin stats overview
│       │   ├── AdminStores.jsx           # Admin store list + add store
│       │   └── AdminUsers.jsx            # Admin user list + add user
│       ├── UserDetails.jsx           # Admin individual user view
│       ├── UserStores.jsx            # User browse + rate stores
│       ├── OwnerDashboard.jsx        # Owner avg rating + raters list
│       ├── ChangePassword.jsx        # Update password (user + owner)
│       ├── DashboardLayout.jsx       # Sidebar + header + content wrapper
│       └── components/
│           ├── Sidebar.jsx           # Collapsible nav (role-aware)
│           ├── DataTable.jsx         # Sortable, filterable table
│           └── StatCard.jsx          # Dashboard metric card
```

---

## Frontend Pages & Components

### Auth Pages

- **LandingPage**: Public home page with hero section, feature highlights, and CTA buttons (Login / Sign Up).
- **LoginPage**: Email + password form, validates fields, routes to role-specific dashboard on success.
- **SignupPage**: Name (20–60 chars), email, address (max 400), password (8–16 + uppercase + special char). Real-time validation feedback.

### Admin Pages

- **AdminDashboard**: 3 stat cards (users, stores, ratings) with icons and gradient backgrounds.
- **AdminUsers**: Sortable/filterable table (name, email, address, role). "Add User" button opens modal with form (name, email, password, address, role select).
- **AdminStores**: Sortable/filterable table (name, email, address, rating). "Add Store" button opens modal.
- **UserDetails**: Detail view for a user. If store_owner → shows their store's average rating.

### User Pages

- **UserStores**: Store cards with search bar (name/address). Each card shows store name, address, overall rating (stars), user's submitted rating, and submit/modify options.
- **ChangePassword**: Current password + new password + confirm password form.

### Owner Pages

- **OwnerDashboard**: Large average rating display + table of users who rated their store (name, email, rating given).
- **ChangePassword**: Same as user change password.

### Shared Components

- **DataTable**: Column definitions, sort state (asc/desc/none per column), filter inputs, click-to-sort headers with arrow indicators.
- **StarRating**: 5 stars, hover fills preview, click sets value. Gold color with scale animation.
- **StatCard**: Icon + large number + label. Subtle gradient background, glow effect.
- **Sidebar**: Role-aware menu items, collapsible on mobile, active link highlight.
- **Modal**: Slide-in from right or center. Backdrop blur overlay. Close on escape/click outside.
- **ProtectedRoute**: Checks auth token + role. Redirects to `/login` or `/unauthorized`.

---

## Form Validations

| Field        | Rule                                      | Frontend             | Backend                       |
| :----------- | :---------------------------------------- | :------------------- | :---------------------------- |
| **Name**     | 20–60 characters                          | Real-time char count | express-validator             |
| **Address**  | Max 400 characters                        | Real-time char count | express-validator             |
| **Password** | 8–16 chars, ≥1 uppercase, ≥1 special char | Strength indicator   | express-validator + regex     |
| **Email**    | Standard email format                     | Regex validation     | express-validator `isEmail()` |

---

## UI Design Direction

- **Theme**: Dark mode — deep slate backgrounds (`slate-900`, `slate-800`)
- **Accent**: Indigo/violet gradient palette
- **Typography**: Inter font from Google Fonts
- **Cards**: Glassmorphism — `backdrop-blur`, subtle borders, gradient accents
- **Tables**: Dark rows with hover highlights, sort arrow icons in headers
- **Animations**: Fade-in on page load, scale-on-hover for cards, smooth sidebar transitions
- **Star Rating**: Animated gold stars with hover preview effect
- **Responsive**: Mobile-first — sidebar collapses to hamburger on small screens

---

## Execution Phases

### Phase 1 — Backend Foundation

- [✅] Express.js setup (server.js + middleware)
- [✅] PostgreSQL connection (config/db.js + .env)
- [✅] **1.1 SQL Schema**
  - [✅] Write `config/init.sql` with CREATE TABLE statements
  - [✅] Create `users` table (id, name, email, password, address, role, timestamps)
  - [✅] Create `stores` table (id, name, email, address, owner_id FK, timestamps)
  - [✅] Create `ratings` table (id, user_id FK, store_id FK, rating, timestamps)
  - [✅] Add CHECK constraints (role values, rating 1–5)
  - [✅] Add UNIQUE constraints (emails, user+store rating combo)
  - [✅] Add indexes (users.email, users.name, stores.email, stores.name)
  - [✅] Run SQL and verify tables in pgAdmin
- [✅] **1.2 Auth Middleware**
  - [✅] Create `middleware/auth.js` — JWT token verification
  - [✅] Add `authenticateToken` function (extract token from header, verify, attach user)
  - [✅] Add `authorizeRoles(...roles)` function (check user role)
  - [ ] Test middleware with a protected test route
- [✅] **1.3 Validation Middleware**
  - [✅] Create `middleware/validate.js` — express-validator rules
  - [✅] Add signup validation (name 20–60, email, password 8–16 + uppercase + special, address max 400)
  - [✅] Add login validation (email, password)
  - [✅] Add password update validation (old password, new password rules)
  - [✅] Add store creation validation (name, email, address)
  - [✅] Add rating validation (rating 1–5)
- [✅] **1.4 Auth Routes & Controller**
  - [✅] Create `routes/auth.routes.js`
  - [✅] Create `controllers/auth.controller.js`
  - [✅] `POST /api/auth/signup` — hash password with bcrypt, insert user, return JWT
  - [✅] `POST /api/auth/login` — verify email + password, return JWT with role
  - [✅] `PUT /api/auth/password` — verify old password, hash new, update
  - [ ] Test all 3 endpoints with Postman / curl
- [✅] **1.5 Seed Script**
  - [✅] Create `seed.js` — run init.sql + insert default admin
  - [✅] Add `npm run seed` script to package.json
  - [✅] Test: run seed → verify admin in pgAdmin → login with admin credentials

---

### Phase 2 — Backend Features

- [✅] **2.1 Admin Dashboard Route**
  - [✅] Create `routes/admin.routes.js`
  - [✅] Create `controllers/admin.controller.js`
  - [✅] `GET /api/admin/dashboard` — query COUNT from users, stores, ratings tables
  - [✅] Protect with `authenticateToken` + `authorizeRoles('admin')`
  - [✅] Test: login as admin → hit dashboard endpoint
- [✅] **2.2 Admin User Management**
  - [✅] `POST /api/admin/users` — create user with any role (admin/user/store_owner)
  - [✅] `GET /api/admin/users` — list all users with query params for filtering (name, email, address, role)
  - [✅] `GET /api/admin/users/:id` — single user details, include store rating if store_owner
  - [✅] Add sorting support (ORDER BY name/email/address/role ASC/DESC)
  - [✅] Test: create users of each role → list → filter → view details
- [✅] **2.3 Admin Store Management**
  - [✅] `POST /api/admin/stores` — create store + assign owner_id
  - [✅] `GET /api/admin/stores` — list stores with avg rating (JOIN + GROUP BY)
  - [✅] Add filtering (name, email, address) and sorting support
  - [✅] Test: create store → assign owner → list with ratings
- [✅] **2.4 Store Routes (Normal Users)**
  - [✅] Create `routes/store.routes.js`
  - [✅] Create `controllers/store.controller.js`
  - [✅] `GET /api/stores` — list all stores with avg rating + search (name/address via ILIKE)
  - [✅] `GET /api/stores/:id` — store details + user's own rating for that store
  - [✅] Test: list stores → search by name → view single store
- [✅] **2.5 Rating Routes**
  - [✅] `POST /api/stores/:id/rating` — submit rating (1–5), prevent duplicates
  - [✅] `PUT /api/stores/:id/rating` — modify existing rating
  - [✅] Test: submit rating → verify in DB → modify → verify update
- [✅] **2.6 Owner Dashboard Route**
  - [✅] Create `routes/owner.routes.js`
  - [✅] Create `controllers/owner.controller.js`
  - [✅] `GET /api/owner/dashboard` — avg rating + list of users who rated (JOIN ratings + users)
  - [✅] Protect with `authorizeRoles('store_owner')`
  - [✅] Test: login as store_owner → view dashboard data

---

### Phase 3 — Frontend Foundation

- [ ] **3.1 Install Dependencies** (already installed)
  - [✅] `react-router-dom` already installed
  - [✅] `axios` already installed
  - [✅] `react-hot-toast` already installed
  - [✅] `lucide-react` already installed
- [✅] **3.2 API Utility**
  - [✅] Create `utils/api.js` — axios instance with baseURL (`http://localhost:5000/api`)
  - [✅] Add JWT interceptor (attach token from localStorage to Authorization header)
  - [✅] Add response interceptor (redirect to login on 401)
- [✅] **3.3 Validators Utility**
  - [✅] Create `utils/validators.js`
  - [✅] `validateName(name)` — 20–60 characters
  - [✅] `validateEmail(email)` — regex pattern
  - [✅] `validatePassword(password)` — 8–16 chars, uppercase, special char
  - [✅] `validateAddress(address)` — max 400 characters
- [✅] **3.4 Auth Context**
  - [✅] Create `context/AuthContext.jsx`
  - [✅] Store: token, user (id, name, email, role), isAuthenticated
  - [✅] Methods: `login()`, `signup()`, `logout()`
  - [✅] Persist token in localStorage, decode JWT to get user info
  - [✅] Wrap app with `AuthProvider` in `main.jsx`
- [✅] **3.5 Protected Route Component**
  - [✅] Create `components/ProtectedRoute.jsx`
  - [✅] Check if user is authenticated → redirect to `/login` if not
  - [✅] Check if user has required role → redirect to `/unauthorized` if wrong role
- [✅] **3.6 Layout Components**
  - [✅] Create `pages/dashboard/components/Sidebar.jsx` — role-aware navigation links
  - [✅] Create `pages/dashboard/DashboardLayout.jsx` — sidebar + header + main content area
  - [✅] Add logout button in header/sidebar
  - [✅] Mobile responsive: hamburger menu toggle
- [✅] **3.7 Shared UI Components**
  - [✅] Create `pages/dashboard/components/DataTable.jsx` — sortable columns, filter inputs, click-to-sort
  - [✅] Create `pages/dashboard/components/StatCard.jsx` — icon + value + label with gradient bg
  - [✅] Create `components/StarRating.jsx` — interactive 1–5 stars, hover preview, click to set
  - [✅] Create `components/Modal.jsx` — backdrop blur, slide-in, close on escape
- [✅] **3.8 Router Setup**
  - [✅] Update `App.jsx` with React Router routes
  - [✅] Add `BrowserRouter` in `main.jsx`
  - [✅] Define all routes with ProtectedRoute wrappers per role
  - [✅] Test: navigate between routes, verify redirects work

---

### Phase 4 — Frontend Pages

- [✅] **4.1 Auth Pages**
  - [✅] Create `pages/LandingPage.jsx` — public home page
  - [✅] Hero section with app name, tagline, and description
  - [✅] Feature highlights (rate stores, manage users, owner dashboard)
  - [✅] CTA buttons: "Login" and "Sign Up"
  - [✅] Create `pages/LoginPage.jsx` — email + password form
  - [✅] Add validation feedback on each field
  - [✅] Route to role-specific dashboard after login
  - [✅] Create `pages/SignupPage.jsx` — name, email, address, password
  - [✅] Add real-time char count for name (20–60) and address (max 400)
  - [✅] Add password strength indicator
  - [✅] Link between login ↔ signup
- [✅] **4.2 Admin Dashboard Page**
  - [✅] Create `pages/dashboard/admin/AdminDashboard.jsx`
  - [✅] Fetch stats from `/api/admin/dashboard`
  - [✅] Display 3 StatCards: total users, stores, ratings
  - [✅] Add loading state and error handling
- [✅] **4.3 Admin Users Page**
  - [✅] Create `pages/dashboard/admin/AdminUsers.jsx`
  - [✅] Fetch users from `/api/admin/users`
  - [✅] Display in DataTable (name, email, address, role)
  - [✅] Add filter inputs above table
  - [✅] Add "Add User" button → opens Modal with form
  - [✅] Click row → navigate to user details
- [✅] **4.4 Admin User Details Page**
  - [✅] Create `pages/dashboard/UserDetails.jsx`
  - [✅] Fetch user from `/api/admin/users/:id`
  - [✅] Display name, email, address, role
  - [✅] If store_owner → show their store's average rating
- [✅] **4.5 Admin Stores Page**
  - [✅] Create `pages/dashboard/admin/AdminStores.jsx`
  - [✅] Fetch stores from `/api/admin/stores`
  - [✅] Display in DataTable (name, email, address, rating)
  - [✅] Add filter inputs and sorting
  - [✅] Add "Add Store" button → opens Modal with form (assign owner)
- [✅] **4.6 User Stores Page**
  - [✅] Create `pages/dashboard/UserStores.jsx`
  - [✅] Fetch stores from `/api/stores`
  - [✅] Display store cards with name, address, overall rating (stars)
  - [✅] Add search bar (filters by name/address)
  - [✅] Show user's own rating per store
  - [✅] Add submit/modify rating with StarRating component
- [✅] **4.7 Change Password Page**
  - [✅] Create `pages/dashboard/ChangePassword.jsx`
  - [✅] Form: current password + new password + confirm new password
  - [✅] Validate new password (8–16, uppercase, special char)
  - [✅] Show success/error toast
- [✅] **4.8 Owner Dashboard Page**
  - [✅] Create `pages/dashboard/OwnerDashboard.jsx`
  - [✅] Fetch from `/api/store_owner/dashboard`
  - [✅] Display average rating (large number + stars)
  - [✅] Display table of users who rated (name, email, rating given)

---

### Phase 5 — Polish & Testing

- [ ] **5.1 Animations**
  - [ ] Add fade-in on page load
  - [ ] Add scale-on-hover for cards and buttons
  - [ ] Add smooth sidebar collapse/expand transition
  - [ ] Add star rating hover animation (gold fill preview)
- [ ] **5.2 Responsive Design**
  - [ ] Test all pages on mobile (375px), tablet (768px), desktop (1280px)
  - [ ] Sidebar → hamburger menu on mobile
  - [ ] DataTable → horizontal scroll on small screens
  - [ ] Forms → full width on mobile
- [ ] **5.3 Validation UX**
  - [ ] Real-time field validation as user types
  - [ ] Show character count for name and address fields
  - [ ] Password strength meter (weak/medium/strong)
  - [ ] Disable submit button until form is valid
- [ ] **5.4 Error Handling**
  - [ ] Add toast notifications (success, error, warning) via react-hot-toast
  - [ ] Handle network errors gracefully
  - [ ] Show "No data" empty states for tables
  - [ ] Loading spinners/skeletons while data fetches
- [ ] **5.5 End-to-End Testing**
  - [ ] Test admin flow: login → dashboard → add user → add store → filter → view details → logout
  - [ ] Test user flow: signup → login → browse → search → rate → modify → change password → logout
  - [ ] Test owner flow: login → dashboard (avg + raters) → change password → logout
  - [ ] Test validation: submit invalid forms → verify error messages
  - [ ] Test sorting: click column headers → verify asc/desc

---

## Verification

1. **Admin flow**: Login → dashboard → add user → add store → filter/sort → view details → logout
2. **User flow**: Signup → login → browse stores → search → rate → modify rating → change password → logout
3. **Owner flow**: Login → view dashboard (avg rating + raters) → change password → logout
4. **Validation**: All form fields against rules
5. **Sorting**: Asc/desc on all table columns
6. **Build check**: `npm run build` passes on frontend (no TypeScript — Vite build only)
