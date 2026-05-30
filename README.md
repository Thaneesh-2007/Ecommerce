# 🛍️ ShopNest — Full-Stack E-Commerce Application

A modern, professional e-commerce platform built with the MERN stack. Designed to showcase full-stack development skills for internship portfolios.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![Tech Stack](https://img.shields.io/badge/Node.js-Express-339933?style=flat&logo=node.js)
![Tech Stack](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat&logo=mongodb)
![Tech Stack](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat&logo=tailwindcss)

---

## ✨ Features

### User Features
- 🔐 JWT Authentication (Register / Login)
- 🛒 Full Cart Management (Add, Update Quantity, Remove)
- 📦 Place Orders with Shipping Details
- 📋 Order History & Status Tracking
- 👤 Profile Management (Update Name, Email, Password)

### Admin Features
- 📊 Dashboard with Stats (Products, Orders, Users, Revenue)
- 📦 Product CRUD (Add, Edit, Delete with Image URL)
- 🚚 Order Management with Status Updates
- 👥 View All Users

### General
- 🔍 Product Search & Category Filtering
- 📄 Pagination
- 📱 Fully Responsive (Mobile, Tablet, Desktop)
- 🔔 Toast Notifications
- ⚡ Loading Spinners & Empty States
- 🛡️ Protected & Role-Based Routes

---

## 🗂️ Folder Structure

```
ecommerce-app/
├── client/                    # React Frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── admin/         # AdminLayout sidebar
│       │   ├── common/        # Spinner, OrderStatusBadge
│       │   ├── layout/        # Navbar, Footer
│       │   └── product/       # ProductCard
│       ├── context/           # AuthContext, CartContext
│       ├── pages/
│       │   ├── auth/          # Login, Register
│       │   ├── user/          # Dashboard, Cart, Checkout, Orders, Profile
│       │   └── admin/         # AdminDashboard, Products, Orders, Users
│       ├── routes/            # ProtectedRoute, AdminRoute
│       ├── services/          # Axios API service
│       └── App.jsx
│
├── server/                    # Node.js + Express Backend
│   ├── config/                # MongoDB connection
│   ├── controllers/           # Auth, Product, Cart, Order
│   ├── middleware/            # JWT Auth middleware
│   ├── models/                # User, Product, Order, Cart
│   ├── routes/                # API Routes
│   ├── seed.js                # Database seeder
│   └── server.js
│
├── package.json               # Root scripts (concurrently)
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

---

### 1. Clone & Install

```bash
# Clone the repository
git clone <your-repo-url>
cd ecommerce-app

# Install all dependencies (root + server + client)
npm run install-all
```

---

### 2. Configure Environment Variables

**Server** — copy and fill:
```bash
cp server/.env.example server/.env
```

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
```

**Client** — copy and fill:
```bash
cp client/.env.example client/.env
```

Edit `client/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

### 3. Seed the Database (Optional but Recommended)

```bash
npm run seed
```

This creates:
- **Admin:** `admin@shopnest.com` / `admin123`
- **User:** `user@shopnest.com` / `user123`
- **12 sample products** with images

---

### 4. Run the App

```bash
# Run both server and client concurrently
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

---

## 🔌 API Reference

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login user |
| GET | `/api/auth/profile` | Private | Get logged-in user |
| PUT | `/api/auth/profile` | Private | Update profile |
| GET | `/api/auth/users` | Admin | Get all users |

### Products
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/products` | Public | Get all (search, filter, paginate) |
| GET | `/api/products/:id` | Public | Get single product |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |

### Cart
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/cart` | Private | Get user's cart |
| POST | `/api/cart/add` | Private | Add item to cart |
| PUT | `/api/cart/update` | Private | Update item quantity |
| DELETE | `/api/cart/remove/:id` | Private | Remove item |
| DELETE | `/api/cart/clear` | Private | Clear cart |

### Orders
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/orders` | Private | Place order |
| GET | `/api/orders/my-orders` | Private | Get user's orders |
| GET | `/api/orders` | Admin | Get all orders |
| PUT | `/api/orders/:id/status` | Admin | Update order status |
| GET | `/api/orders/stats` | Admin | Dashboard stats |

---

## 🌐 Deployment

### Frontend → Vercel
```bash
cd client
npm run build
# Push to GitHub, import in Vercel
# Set env: REACT_APP_API_URL=https://your-backend.onrender.com/api
```

### Backend → Render
```
Build Command: cd server && npm install
Start Command: node server/server.js
Environment Variables: PORT, MONGO_URI, JWT_SECRET, NODE_ENV=production
```

### Database → MongoDB Atlas
1. Create free cluster at https://cloud.mongodb.com
2. Whitelist all IPs: `0.0.0.0/0`
3. Get connection string and set as `MONGO_URI`

---

## 🎨 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, React Router v6, Tailwind CSS |
| State | Context API (Auth + Cart) |
| HTTP | Axios |
| Icons | React Icons |
| Notifications | React Hot Toast |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Dev Tools | Nodemon, Concurrently |

---

## 📸 Color Palette

| Role | Color |
|------|-------|
| Primary | `#2563EB` (Blue) |
| Secondary | `#4F46E5` (Indigo) |
| Background | `#F8FAFC` (Light Gray) |
| Cards | `#FFFFFF` (White) |
| Text | `#1F2937` (Dark Gray) |
| Success | `#10B981` (Green) |
| Danger | `#EF4444` (Red) |

---

## 👨‍💻 Author

Built for internship portfolio demonstration. Showcases:
- Full-stack MERN development
- REST API design
- JWT Authentication & Authorization
- Role-based access control
- Responsive UI design
- State management with Context API
- MongoDB schema design

---

*Made with ❤️ using React, Node.js, Express & MongoDB*
