# OrderEats

OrderEats is an online food ordering platform built with the MERN stack (MongoDB, Express, React, Node.js). Users can browse menus, add items to cart, and place orders with secure payment via Stripe.

## Running the Project Locally

### Prerequisites

- Node.js
- MongoDB (local or Atlas)
- Stripe account (for payments)

### Setup

1. **Clone and enter the repo**

   ```bash
   git clone <your-repo-url>
   cd Food-Delivery-main
   ```

2. **Backend**

   ```bash
   cd backend
   npm install
   ```

   Create a `.env` in the `backend` folder with:

   ```
   JWT_SECRET=your_jwt_secret
   SALT=your_bcrypt_salt
   MONGO_URL=your_mongodb_connection_string
   STRIPE_SECRET_KEY=your_stripe_secret_key
   ```

3. **Frontend (customer app)**

   ```bash
   cd frontend
   npm install
   ```

   In `src/context/StoreContext.jsx`, set `url` to your backend base URL (e.g. `http://localhost:4000`).

4. **Admin panel**

   ```bash
   cd admin
   npm install
   ```

   In `src/App.jsx`, set `url` to your backend base URL.

   In `backend/controllers/orderController.js`, set `frontend_url` to your frontend URL (e.g. `http://localhost:3000`) for payment redirects.

### Run

- Backend: from `backend`, run `nodemon server.js` or `npm run server`
- Frontend: from `frontend`, run `npm start`
- Admin: from `admin`, run `npm run dev`

## Features

- **Customer:** Browse menu, filter by category, add to cart, checkout with delivery details, Stripe payment, order history
- **Admin:** Sign in, add/edit/remove food items, view and update order status
- JWT auth, bcrypt password hashing, role-based access (user vs admin)
- REST APIs, Multer for image uploads

## Tech Stack

- **Frontend & Admin:** React, Vite, React Router, Axios, React Toastify
- **Backend:** Node.js, Express, Mongoose, JWT, Stripe, Multer, Validator

## License

ISC
