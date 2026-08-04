Here is a comprehensive, modern **`README.md`** tailored specifically for your **MovieVerse** project. It showcases your sleek tech stack, features, API routes, setup steps, and deployment details.

Simply create a file named `README.md` in the root of your project and paste this content:

```markdown
# 🎬 MovieVerse — Curated Cinematic Archive

![MovieVerse Banner](https://img.shields.io/badge/Status-Live-brightgreen) ![License](https://img.shields.io/badge/License-MIT-blue) ![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-emerald) ![Vercel](https://img.shields.io/badge/Vercel-Deployed-black)

MovieVerse is an ultra-modern, high-contrast digital sanctuary built for movie lovers. Users can explore curated titles, write and recalculate ratings/reviews in real time, and manage a personalized watchlist with JWT authentication.

---

## ✨ Features

- 🔐 **User Authentication**: Secure signup and login powered by JSON Web Tokens (JWT) and `bcryptjs`.
- 🍿 **Curated Movie Archive**: Browse, search, and filter a collection of 50+ handpicked cinematic titles.
- 📝 **Interactive Reviews & Ratings**: Submit reviews with automatic, dynamic recalculation of movie average ratings.
- 📌 **Personal Watchlist**: Instantly toggle movies into or out of your saved watchlist.
- 🎨 **Sleek Cyberpunk/Dark Mode UI**: Fast, responsive static frontend served directly via Express.
- ☁️ **Production-Ready Deployment**: Configured for seamless serverless execution on **Vercel** with **MongoDB Atlas**.

---

## 🛠️ Tech Stack

### **Backend**
* **Node.js** & **Express.js** — RESTful API & static asset hosting
* **MongoDB** & **Mongoose** — NoSQL database & object modeling
* **JWT (JSON Web Tokens)** — Stateless route protection
* **Bcrypt.js** — Password hashing

### **Frontend**
* **HTML5**, **CSS3** (High-contrast theme), & **Vanilla JavaScript (ES6+)**

---

## 📁 Project Structure

```text
movie-verse/
├── config/
│   └── db.js                 # MongoDB connection logic
├── middlewares/
│   └── authMiddleware.js     # JWT authorization middleware
├── models/
│   ├── user.js               # User Schema (Auth & Watchlist)
│   ├── movie.js              # Movie Schema
│   └── review.js             # Review Schema
├── public/
│   ├── index.html            # Main web page
│   ├── styles.css            # Custom CSS styles
│   └── app.js                # Frontend API interactions
├── routes/
│   ├── authRoutes.js         # Register & Login endpoints
│   ├── movieRoutes.js        # Movie fetch/search endpoints
│   ├── watchlistRoutes.js    # Watchlist toggle & fetch routes
│   └── reviewRoutes.js       # Review creation & user reviews
├── server.js                 # Express server & static asset routes
├── vercel.json               # Serverless deployment configuration
└── package.json              # Project dependencies

```

---

## 🚀 Getting Started Locally

### Prerequisites

Make sure you have installed:

* [Node.js](https://nodejs.org/) (v18 or higher)
* [Git](https://git-scm.com/)
* A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (or local MongoDB running)

### Setup Steps

1. **Clone the repository:**
```bash
git clone [https://github.com/YOUR_USERNAME/movie-verse.git](https://github.com/YOUR_USERNAME/movie-verse.git)
cd movie-verse

```


2. **Install dependencies:**
```bash
npm install

```


3. **Configure Environment Variables:**
Create a `.env` file in the root directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

```


4. **Run the local development server:**
```bash
npm start
# or for development mode:
npx nodemon server.js

```


5. **Open in Browser:**
Visit `http://localhost:5000` to see MovieVerse live!

---

## 📡 API Endpoints Summary

### 🔑 **Authentication** (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Register a new user account | ❌ |
| `POST` | `/api/auth/login` | Authenticate user & receive JWT | ❌ |

### 🎬 **Movies** (`/api/movies`)

| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `GET` | `/api/movies` | Get all movies (supports search query) | ❌ |
| `GET` | `/api/movies/:id` | Get details for a specific movie | ❌ |

### 📌 **Watchlist** (`/api/watchlist`)

| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `GET` | `/api/watchlist` | Fetch logged-in user's watchlist | ✅ |
| `POST` | `/api/watchlist/toggle` | Add/Remove a movie from watchlist | ✅ |

 💬 **Reviews** (`/api/reviews`)

| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `POST` | `/api/reviews` | Submit a movie review & update rating |  |
| `GET` | `/api/reviews/me` | Fetch reviews created by current user |  |

---

 ☁️ Deployment

This project is optimized for deployment on Vercel.

1. Push your repository to GitHub.
2. Import the repository into your [Vercel Dashboard](https://vercel.com).
3. Add your `MONGO_URI` and `JWT_SECRET` in **Environment Variables**.
4. Click **Deploy**!

---

📝 License

Distributed under the MIT License. See `LICENSE` for more information.

```

```
