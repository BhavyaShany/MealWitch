# MealWitch — Full-Stack Food Ordering Web Application (https://mealwitch.vercel.app/)

**MealWitch** is a second-year full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) capstone project with a DoorDash-style landing page, **role-separated portals** for **Customers** and **Sellers**, a live food menu, persistent cart, order checkout, and a kitchen management dashboard.

---

## Project Architecture & Folder Structure

```text
MealWitch/
├── backend/
│   ├── .env.example              # Environment variable template
│   ├── package.json
│   └── src/
│       ├── config/               # Database connection (MongoDB)
│       ├── constants/            # Shared roles, food categories, order statuses
│       ├── controllers/          # Request handlers (auth, food, order)
│       ├── middleware/           # JWT auth, role guards, error handler, image uploads
│       ├── models/               # Mongoose schemas (User, FoodItem, Order)
│       ├── routes/               # Express route definitions
│       ├── seeds/                # Optional demo seed script
│       ├── utils/                # JWT token generator
│       ├── app.js                # Express app setup
│       └── server.js             # Entry point
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js            # Vite dev server + API proxy
    └── src/
        ├── api/                  # Axios client and endpoint modules
        ├── components/
        │   ├── admin/            # Seller dashboard tables & dish modal
        │   ├── auth/             # Shared split-panel auth shell
        │   ├── cart/             # Cart rows & order summary
        │   ├── common/           # Navbar, Footer, ProtectedRoute, Spinner
        │   └── menu/             # Menu hero, category filter, food cards
        ├── context/              # AuthContext & CartContext state providers
        ├── pages/                # Landing, Customer & Seller portal pages
        ├── styles/               # Global CSS design system
        ├── App.jsx               # Route configuration
        └── main.jsx              # Application mount
```

---

## Core Features

### Landing page (`/`)
- DoorDash-inspired hero with live menu search and two clearly separated role entry buttons: **Customer?** and **Seller?**.
- "Popular right now" strip pulled from the MongoDB menu.
- Each role has its own sign-in / create-account links — accounts are always created by the user, no fixed demo usernames.

### Dual Authentication Portals
- **Customer Portal (`/login`, `/register`)**: `POST /api/auth/login` and `POST /api/auth/register`. Seller accounts are refused with `403 Forbidden`.
- **Seller Portal (`/seller/login`, `/seller/register`)**: `POST /api/auth/admin/login` and `POST /api/auth/admin/register`. Customer accounts are refused with `403 Forbidden`.

### Customer Experience
- Browse dishes by category (`Starters`, `Mains`, `Pizzas`, `Burgers`, `Desserts`, `Beverages`) and live search at `/menu`.
- Add dishes to a persistent cart, adjust quantities, and see live delivery-fee calculation (free delivery on orders ₹500+).
- Place orders with delivery details and track order status at `/orders`.

### Seller Dashboard (`/seller/dashboard`)
- Add new menu dishes with optional image URL or uploaded image file.
- Edit dishes, toggle menu availability, or remove items.
- View all customer orders and update fulfillment status (`Pending` -> `Preparing` -> `Out for Delivery` -> `Delivered` / `Cancelled`).

---

## Quick Start

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env   # Preconfigured for local MongoDB
npm run seed           # Optional: 8 sample dishes (no accounts)
npm run dev            # Runs API on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev            # Runs React UI on http://localhost:5173
```

### Accounts

No accounts are seeded. Register a customer or seller from the landing page; the only email requirement is that the address contains an `@`.
