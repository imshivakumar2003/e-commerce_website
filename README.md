# MERN E-Commerce Platform

A full-stack e-commerce starter with JWT authentication, searchable product listings, cart and checkout flow, Stripe Checkout integration, and an admin inventory dashboard.

## Tech Stack

- MongoDB + Mongoose
- Express.js + Node.js
- React + Vite
- JWT authentication
- Stripe Checkout

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create `server/.env` from `server/.env.example` and add your MongoDB URI, JWT secret, and Stripe key.

3. Seed sample products and an admin user:

```bash
npm run seed
```

4. Run both apps:

```bash
npm run dev
```

The API runs at `http://localhost:5000` and the React app at `http://localhost:5173`.

## Seeded Login

- Admin: `admin@example.com`
- Password: `Admin123!`

## Main Features

- Register/login with JWT
- Product search, category filter, price filter, and sorting
- Persistent cart backed by MongoDB for signed-in users
- Stripe Checkout session creation
- Order creation and status tracking
- Admin product create/update/delete controls
