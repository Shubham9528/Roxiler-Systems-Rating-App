# Store Rating Platform — Implementation Plan

A full-stack web application where users can submit ratings (1–5) for stores. Supports three roles: **System Administrator**, **Normal User**, and **Store Owner**, each with distinct functionality.

## Tech Stack

| Layer | Technology |
|:---|:---|
| **Frontend** | React 19 + TypeScript + Vite + Tailwind CSS v4 |
| **Backend** | Express.js + TypeScript |
| **Database** | PostgreSQL |
| **Auth** | JWT (access + refresh tokens), bcrypt for password hashing |
| **Routing** | React Router v7 |

---

## Open Questions

> **Database hosting**: Do you have a PostgreSQL instance running locally, or should I provide Docker Compose setup for it?

> **Seeding**: The System Administrator cannot sign up — they must be seeded. I'll create a seed script to add a default admin (`admin@roxiler.com` / `Admin@123`). Is that acceptable?

> **Store Owners**: Store Owners cannot sign up either (per the spec). Only the admin can create stores and assign owners. Confirm this interpretation is correct.

---

## Database Schema

### Tables

#### 1. `users`

| Column | Type | Constraints |
|:---|:---|:---|
| `id` | SERIAL | PRIMARY KEY |
| `name` | VARCHAR(60) | NOT NULL, MIN 20 chars (app-level) |
| `email` | VARCHAR(255) | NOT NULL, UNIQUE |
| `password` | VARCHAR(255) | NOT NULL (hashed) |
| `address` | TEXT | MAX 400 chars (app-level) |
| `role` | VARCHAR(20) | NOT NULL, CHECK (admin / user / store_owner) |
| `created_at` | TIMESTAMP | DEFAULT NOW() |
| `updated_at` | TIMESTAMP | DEFAULT NOW() |

#### 2. `stores`

| Column | Type | Constraints |
|:---|:---|:---|
| `id` | SERIAL | PRIMARY KEY |
| `name` | VARCHAR(60) | NOT NULL |
| `email` | VARCHAR(255) | NOT NULL, UNIQUE |
| `address` | TEXT | |
| `owner_id` | INTEGER | FOREIGN KEY → users(id) |
| `created_at` | TIMESTAMP | DEFAULT NOW() |
| `updated_at` | TIMESTAMP | DEFAULT NOW() |

#### 3. `ratings`

| Column | Type | Constraints |
|:---|:---|:---|
| `id` | SERIAL | PRIMARY KEY |
| `user_id` | INTEGER | FOREIGN KEY → users(id), NOT NULL |
| `store_id` | INTEGER | FOREIGN KEY → stores(id), NOT NULL |
| `rating` | INTEGER | NOT NULL, CHECK (1–5) |
| `created_at` | TIMESTAMP | DEFAULT NOW() |
| `updated_at` | TIMESTAMP | DEFAULT NOW() |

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
├── src/
│   ├── index.ts                    # Express entry point
│   ├── config/
│   │   └── db.ts                   # PostgreSQL pool connection
│   ├── middleware/
│   │   ├── auth.ts                 # JWT verify + role authorization
│   │   └── validate.ts             # Express-validator rules
│   ├── controllers/
│   │   ├── auth.controller.ts      # Signup, login, password update
│   │   ├── admin.controller.ts     # Admin CRUD + dashboard
│   │   ├── store.controller.ts     # Store listing, search, ratings
│   │   └── owner.controller.ts     # Owner dashboard
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── admin.routes.ts
│   │   ├── store.routes.ts
│   │   └── owner.routes.ts
│   └── seed.ts                     # DB init + admin seeding
├── tsconfig.json
├── package.json
└── .env
```

---

## API Endpoints

### Auth Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|:---|:---|:---|:---|
| POST | `/signup` | Register new user (role: user) | Public |
| POST | `/login` | Login (all roles) | Public |
| PUT | `/password` | Update password | Authenticated |

### Admin Routes (`/api/admin`) — Admin only

| Method | Endpoint | Description |
|:---|:---|:---|
| GET | `/dashboard` | Stats: total users, stores, ratings |
| POST | `/users` | Create user (any role) |
| GET | `/users` | List users with filter/sort/pagination |
| GET | `/users/:id` | User details (+ rating if store_owner) |
| POST | `/stores` | Create store + assign owner |
| GET | `/stores` | List stores with filter/sort |

### Store Routes (`/api/stores`) — Authenticated users

| Method | Endpoint | Description |
|:---|:---|:---|
| GET | `/` | List all stores (search by name/address) |
| GET | `/:id` | Store details + user's own rating |
| POST | `/:id/rating` | Submit rating (1–5) |
| PUT | `/:id/rating` | Modify existing rating |

### Owner Routes (`/api/owner`) — Store owners only

| Method | Endpoint | Description |
|:---|:---|:---|
| GET | `/dashboard` | Average rating + list of raters |

---

## Frontend — File Structure

```
frontend/src/
├── main.tsx                          # Entry point with BrowserRouter
├── App.tsx                           # Routes + ProtectedRoute wrappers
├── index.css                         # Tailwind + global styles
├── context/
│   └── AuthContext.tsx               # Auth state, login/logout/signup
├── utils/
│   ├── api.ts                        # Axios instance + JWT interceptor
│   └── validators.ts                 # Client-side validation functions
├── components/
│   ├── ProtectedRoute.tsx            # Route guard by role
│   ├── Sidebar.tsx                   # Collapsible nav (role-aware)
│   ├── DashboardLayout.tsx           # Sidebar + header + content wrapper
│   ├── DataTable.tsx                 # Sortable, filterable table
│   ├── StatCard.tsx                  # Dashboard metric card
│   ├── StarRating.tsx                # Interactive 1–5 star input
│   └── Modal.tsx                     # Reusable modal with backdrop
├── pages/
│   ├── LoginPage.tsx                 # Single login (all roles)
│   ├── SignupPage.tsx                # Normal user registration
│   ├── admin/
│   │   ├── AdminDashboard.tsx        # Stats overview
│   │   ├── AdminStores.tsx           # Store list + add store
│   │   ├── AdminUsers.tsx            # User list + add user
│   │   └── UserDetails.tsx           # Individual user view
│   ├── user/
│   │   ├── UserStores.tsx            # Browse + rate stores
│   │   └── ChangePassword.tsx        # Update password
│   └── owner/
│       ├── OwnerDashboard.tsx        # Avg rating + raters list
│       └── ChangePassword.tsx        # Update password
```

---

## Frontend Pages & Components

### Auth Pages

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

| Field | Rule | Frontend | Backend |
|:---|:---|:---|:---|
| **Name** | 20–60 characters | Real-time char count | express-validator |
| **Address** | Max 400 characters | Real-time char count | express-validator |
| **Password** | 8–16 chars, ≥1 uppercase, ≥1 special char | Strength indicator | express-validator + regex |
| **Email** | Standard email format | Regex validation | express-validator `isEmail()` |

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
- PostgreSQL schema (tables, indexes, constraints)
- Express.js setup with TypeScript
- Auth routes (signup, login, password update)
- JWT middleware + role authorization
- Seed script (default admin account)

### Phase 2 — Backend Features
- Admin routes (dashboard, user CRUD, store CRUD)
- Store routes (listing, search, rating submit/modify)
- Owner routes (dashboard)
- Filtering and sorting query support
- Validation middleware for all endpoints

### Phase 3 — Frontend Foundation
- React Router setup with protected routes
- Auth context (JWT storage, login/logout state)
- Layout components (Sidebar, DashboardLayout)
- Shared components (DataTable, StarRating, StatCard, Modal)

### Phase 4 — Frontend Pages
- Auth pages (Login, Signup)
- Admin pages (Dashboard, Users, Stores, UserDetails)
- User pages (Stores with ratings, ChangePassword)
- Owner pages (Dashboard, ChangePassword)

### Phase 5 — Polish & Testing
- Micro-animations and transitions
- Responsive design refinements
- Full form validation UX
- End-to-end testing of all flows
- Error handling and toast notifications

---

## Verification

1. **Admin flow**: Login → dashboard → add user → add store → filter/sort → view details → logout
2. **User flow**: Signup → login → browse stores → search → rate → modify rating → change password → logout
3. **Owner flow**: Login → view dashboard (avg rating + raters) → change password → logout
4. **Validation**: All form fields against rules
5. **Sorting**: Asc/desc on all table columns
6. **Type check**: `npm run build` passes on frontend
