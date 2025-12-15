# 🛒 Online Auction System - MERN Stack Web App

![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-blue)

---

A modern **Online Auction System** built with the **MERN stack (MongoDB, Express, React, Node.js)** featuring real-time bidding, secure authentication, admin dashboard, and a beautiful **dark/light mode** toggle. Users can create auctions, upload images via Cloudinary, and bid on products with a premium, responsive UI.

> 🎨 **Enhanced with modern UI/UX** - Dark mode, glassmorphism effects, gradient backgrounds, and smooth animations for an exceptional user experience.

## ✨ Key Features

### 🎨 **Modern UI/UX**
- **Dark/Light Mode Toggle** - Seamless theme switching with localStorage persistence
- **Glassmorphism Effects** - Frosted glass design on cards and modals
- **Gradient Backgrounds** - Beautiful color transitions (Indigo → Purple → Pink)
- **Smooth Animations** - Blob animations, fade-ins, hover effects, and transitions
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Custom Scrollbar** - Styled scrollbars that adapt to the theme

### 🔐 **Security & Authentication**
- **JWT Authentication** with httpOnly cookies (XSS protection)
- **Role-Based Access Control** (User, Admin)
- **Device & Location Tracking** on login
- **Secure Password Hashing** with bcrypt
- **Protected Routes** for authenticated users

### 🎯 **Core Functionality**
- **Create Auctions** - Upload images, set starting prices, and deadlines
- **Real-Time Bidding** - Place bids and track auction status
- **User Dashboard** - View your auctions, bids, and statistics
- **Admin Panel** - Manage users, auctions, and system settings
- **Image Upload** - Cloudinary integration for fast, reliable image hosting
- **Search & Filter** - Find auctions by category, price, or status

### 📊 **Admin Features**
- User management (view, edit, delete users)
- Auction moderation and management
- System statistics and analytics
- Device and login tracking
- Role assignment and permissions

---

## 🖼️ Screenshots

### Light Mode
![Light Mode Landing](https://via.placeholder.com/800x400?text=Light+Mode+Landing+Page)

### Dark Mode
![Dark Mode Landing](https://via.placeholder.com/800x400?text=Dark+Mode+Landing+Page)

### Admin Dashboard
![Admin Dashboard](https://via.placeholder.com/800x400?text=Admin+Dashboard)

---

## 🛠️ Tech Stack

### Frontend
- **React 19** - Latest React with Vite for blazing-fast development
- **TailwindCSS v3** - Utility-first CSS with dark mode support
- **Redux Toolkit** - State management for auth and global state
- **TanStack Query** - Server state management and caching
- **React Router v7** - Client-side routing
- **Axios** - HTTP client for API requests
- **React Icons** - Beautiful icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Multer** - File upload middleware
- **Cloudinary** - Cloud-based image storage
- **bcrypt** - Password hashing

### DevOps & Tools
- **Vite** - Next-generation frontend tooling
- **ESLint** - Code linting
- **Git** - Version control
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

---

## 📁 Project Structure

```
online-auction-system/
├── client/                     # React frontend
│   ├── public/                # Static assets
│   ├── src/
│   │   ├── api/              # API service functions
│   │   │   ├── admin.js      # Admin API calls
│   │   │   ├── auction.js    # Auction API calls
│   │   │   ├── contact.js    # Contact API calls
│   │   │   └── user.js       # User API calls
│   │   ├── assets/           # Images and media
│   │   ├── components/       # Reusable components
│   │   │   ├── Landing/      # Landing page components
│   │   │   │   ├── Hero.jsx  # Hero section with gradients
│   │   │   │   ├── Features.jsx  # Glassmorphism cards
│   │   │   │   ├── Auction.jsx   # Live auctions display
│   │   │   │   └── CTA.jsx   # Call-to-action section
│   │   │   ├── Navbar.jsx    # Navigation with theme toggle
│   │   │   ├── Footer.jsx    # Footer component
│   │   │   └── AuctionCard.jsx  # Auction item card
│   │   ├── context/          # React Context providers
│   │   │   └── ThemeContext.jsx  # Dark/Light mode context
│   │   ├── init/             # Initialization components
│   │   │   └── InitAuth.jsx  # Auth initialization
│   │   ├── layout/           # Layout components
│   │   │   ├── MainLayout.jsx    # Authenticated layout
│   │   │   ├── AdminLayout.jsx   # Admin layout
│   │   │   └── OpenLayout.jsx    # Public layout
│   │   ├── pages/            # Page components
│   │   │   ├── Admin/        # Admin pages
│   │   │   ├── legal/        # Legal pages
│   │   │   ├── Landing.jsx   # Landing page
│   │   │   ├── Login.jsx     # Login with glassmorphism
│   │   │   ├── Signup.jsx    # Signup with glassmorphism
│   │   │   ├── Dashboard.jsx # User dashboard
│   │   │   └── CreateAuction.jsx  # Create auction form
│   │   ├── routers/          # Route configurations
│   │   │   ├── openRoutes.jsx      # Public routes
│   │   │   ├── protectedRoutes.jsx # Auth routes
│   │   │   └── adminRouter.jsx     # Admin routes
│   │   ├── store/            # Redux store
│   │   │   └── auth/         # Auth slice
│   │   ├── utils/            # Utility functions
│   │   ├── index.css         # Global styles & animations
│   │   └── main.jsx          # App entry point
│   ├── .env                  # Environment variables (gitignored)
│   ├── .env.example          # Environment template
│   ├── .gitignore            # Git ignore rules
│   ├── package.json          # Dependencies
│   ├── postcss.config.js     # PostCSS configuration
│   ├── tailwind.config.js    # Tailwind configuration
│   └── vite.config.js        # Vite configuration
│
└── server/                    # Express backend
    ├── controllers/          # Request handlers
    │   ├── authController.js     # Auth logic
    │   ├── auctionController.js  # Auction logic
    │   ├── userController.js     # User logic
    │   └── adminController.js    # Admin logic
    ├── middleware/           # Custom middleware
    │   ├── auth.js          # JWT verification
    │   └── adminCheck.js    # Admin role check
    ├── models/              # Mongoose models
    │   ├── User.js          # User schema
    │   ├── Auction.js       # Auction schema
    │   └── Bid.js           # Bid schema
    ├── routes/              # API routes
    │   ├── authRoutes.js    # Auth endpoints
    │   ├── auctionRoutes.js # Auction endpoints
    │   ├── userRoutes.js    # User endpoints
    │   └── adminRoutes.js   # Admin endpoints
    ├── services/            # External services
    │   └── cloudinary.js    # Cloudinary integration
    ├── utils/               # Utility functions
    ├── connection.js        # MongoDB connection
    ├── index.js            # Server entry point
    ├── .env                # Environment variables (gitignored)
    ├── .env.example        # Environment template
    ├── .gitignore          # Git ignore rules
    └── package.json        # Dependencies
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB** (local or MongoDB Atlas)
- **Cloudinary Account** (for image uploads)
- **Git** (for version control)

### 1. Clone the Repository

```bash
git clone https://github.com/L4mL4mmm/online-auction-system.git
cd online-auction-system
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create `server/.env` file:
```env
PORT=3000
ORIGIN=http://localhost:5173
MONGO_URL=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>
JWT_SECRET=<your-super-secret-jwt-key-here>
CLOUDINARY_CLOUD_NAME=<your-cloud-name>
CLOUDINARY_API_KEY=<your-api-key>
CLOUDINARY_API_SECRET=<your-api-secret>
CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>
RESEND_API_KEY=<your-resend-api-key>
```

Start the server:
```bash
npm run dev
```

Server runs on **http://localhost:3000**

### 3. Setup Frontend

```bash
cd ../client
npm install
```

Create `client/.env` file:
```env
VITE_API=http://localhost:3000
VITE_AUCTION_API=http://localhost:3000/auction
```

Start the client:
```bash
npm run dev
```

Client runs on **http://localhost:5173**

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Admin Panel**: http://localhost:5173/admin (requires admin role)

---

## 🎨 Dark Mode Implementation

The application features a fully functional dark/light mode toggle:

### Features
- **Theme Toggle Button** - Sun/Moon icon in the navbar
- **localStorage Persistence** - Theme preference is saved
- **Smooth Transitions** - 300ms color transitions
- **Complete Coverage** - All components support both themes

### How It Works

1. **ThemeContext** (`client/src/context/ThemeContext.jsx`)
   - Manages global theme state
   - Applies `dark` class to `<html>` element
   - Saves preference to localStorage

2. **TailwindCSS Dark Mode** (`tailwind.config.js`)
   - Uses `class` strategy for dark mode
   - All components use `dark:` variants

3. **Custom Styles** (`client/src/index.css`)
   - Animations (blob, fade-in-up, pulse-glow)
   - Glassmorphism effects
   - Custom scrollbar styling

### Color Palette

**Light Mode:**
- Background: White, Gray-50
- Text: Gray-900, Gray-600
- Accent: Indigo-600, Purple-600, Pink-500

**Dark Mode:**
- Background: Gray-900, Gray-800
- Text: White, Gray-300
- Accent: Indigo-400, Purple-400, Pink-400

---

## 📡 API Endpoints

### Authentication (`/auth`)

| Method | Endpoint       | Description              | Access |
|--------|----------------|--------------------------|--------|
| POST   | `/auth/signup` | Register new user        | Public |
| POST   | `/auth/login`  | Login user (sets cookie) | Public |
| POST   | `/auth/logout` | Logout user              | Auth   |

### User (`/user`)

| Method | Endpoint | Description                        | Access |
|--------|----------|------------------------------------|--------|
| GET    | `/user`  | Get current user (auto-login)      | Auth   |

### Auctions (`/auction`)

| Method | Endpoint         | Description                    | Access |
|--------|------------------|--------------------------------|--------|
| GET    | `/auction/stats` | Dashboard statistics           | Auth   |
| GET    | `/auction/`      | Get all auctions               | Public |
| POST   | `/auction/`      | Create new auction             | Auth   |
| GET    | `/auction/:id`   | Get single auction             | Public |
| POST   | `/auction/:id`   | Place bid on auction           | Auth   |

### Admin (`/admin`)

| Method | Endpoint              | Description           | Access |
|--------|-----------------------|-----------------------|--------|
| GET    | `/admin/users`        | Get all users         | Admin  |
| GET    | `/admin/auctions`     | Get all auctions      | Admin  |
| DELETE | `/admin/user/:id`     | Delete user           | Admin  |
| DELETE | `/admin/auction/:id`  | Delete auction        | Admin  |

---

## 🔐 Security Features

### Authentication
- **httpOnly Cookies** - Tokens not accessible via JavaScript (XSS protection)
- **JWT Tokens** - Secure token-based authentication
- **Password Hashing** - bcrypt with salt rounds
- **CORS Protection** - Configured allowed origins

### Data Protection
- **Environment Variables** - Sensitive data in `.env` files (gitignored)
- **Input Validation** - Server-side validation for all inputs
- **MongoDB Injection Prevention** - Mongoose schema validation
- **Role-Based Access** - Admin-only routes protected

### Best Practices
- `.gitignore` files protect `.env` from being committed
- `.env.example` templates for easy setup
- Secure cookie settings (httpOnly, sameSite)
- Device and location tracking for security audits

---

## 🎯 Features in Detail

### User Features
- ✅ Sign up and login with email/password
- ✅ Create auctions with image upload
- ✅ Browse all active auctions
- ✅ Place bids on auctions
- ✅ View personal dashboard with statistics
- ✅ Track your auctions and bids
- ✅ Toggle between dark and light themes
- ✅ Responsive design for all devices

### Admin Features
- ✅ View all users and their details
- ✅ View all auctions and bids
- ✅ Delete users and auctions
- ✅ Track user devices and locations
- ✅ System statistics and analytics
- ✅ Role management

### UI/UX Features
- ✅ Dark/Light mode with smooth transitions
- ✅ Glassmorphism effects on cards
- ✅ Gradient backgrounds and text
- ✅ Animated blob shapes
- ✅ Hover effects and micro-animations
- ✅ Custom styled scrollbars
- ✅ Loading states and error handling
- ✅ Toast notifications (planned)

---

## 🚢 Deployment

### Frontend (Vercel)

1. Build the client:
```bash
cd client
npm run build
```

2. Deploy to Vercel:
```bash
vercel deploy
```

3. Set environment variables in Vercel dashboard:
   - `VITE_API` - Your backend URL
   - `VITE_AUCTION_API` - Your auction API URL

### Backend (Railway/Render/Heroku)

1. Push to your hosting platform
2. Set environment variables:
   - `PORT`
   - `ORIGIN` - Your frontend URL
   - `MONGO_URL`
   - `JWT_SECRET`
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
   - `CLOUDINARY_URL`
   - `RESEND_API_KEY`

3. Deploy and start the server

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@L4mL4mmm](https://github.com/L4mL4mmm)
- Repository: [online-auction-system](https://github.com/L4mL4mmm/online-auction-system)

---

## 🙏 Acknowledgments

- Original project structure by [theavnishkumar](https://github.com/theavnishkumar)
- Dark mode implementation and UI enhancements
- TailwindCSS for the amazing utility-first CSS framework
- Cloudinary for reliable image hosting
- MongoDB Atlas for database hosting

---

## 📧 Support

If you have any questions or need help, please open an issue or contact me.

---

## 🎉 Recent Updates

### v2.0 - Dark Mode & UI Overhaul
- ✨ Implemented dark/light mode toggle with localStorage persistence
- 🎨 Enhanced UI with gradients, glassmorphism, and animations
- 🌙 Theme toggle in navbar (sun/moon icon)
- 💅 Updated all components for dark mode support
- 🔧 Migrated from TailwindCSS v4 to v3 for better compatibility
- 🔒 Added comprehensive `.gitignore` for security
- 📱 Improved responsive design across all pages

---

**⭐ If you find this project helpful, please give it a star!**
