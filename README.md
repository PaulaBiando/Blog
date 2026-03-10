<div align="center">
<img src="./assets/Journal Homepage.png" alt="Paula Biando Blog Header" width="100%" />
</div>

# 📖 Paula Biando — The Journal

A modern, full-featured blog platform built with **React**, **TypeScript**, **Firebase**, and **Vite**. Features a clean editorial aesthetic, admin dashboard, real-time data, and Firebase Hosting deployment.

🌐 **Live Site**: [journalblog-102b7.web.app](https://journalblog-102b7.web.app)

---

## ✨ Features

- 📝 **Create, edit & delete posts** — Full CRUD with Markdown support
  <p align="center">
    <img src="./assets/Create Post.png" alt="Create Post" width="45%" />
    <img src="./assets/Edit and Delete.png" alt="Edit and Delete" width="45%" />
  </p>
- 🔐 **Firebase Authentication** — Secure login with admin role
- 💬 **Comments** — Readers can leave responses on posts
  <p align="center">
    <img src="./assets/Responses.png" alt="Comments" width="80%" />
  </p>



- 🔍 **Search** — Filter posts by title or category
  <p align="center">
    <img src="./assets/Search.png" alt="Search" width="80%" />
  </p>
- 📊 **Admin Dashboard** — Manage all content from one place
  <p align="center">
    <img src="./assets/Admin Dashboard.png" alt="Admin Dashboard" width="80%" />
  </p>
- ☁️ **Firebase Realtime Database** — Live data, no server required
- 🚀 **Firebase Hosting** — Deployed as a static SPA


---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| Animations | Motion (Framer Motion) |
| Backend / DB | Firebase Realtime Database |
| Auth | Firebase Authentication |
| Build | Vite |
| Hosting | Firebase Hosting |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A Firebase project (already configured)

### 1. Clone the repository
```bash
git clone https://github.com/PaulaBiando/Blog.git
cd Blog
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run locally (development)
```bash
npm run dev
```

The app runs at `http://localhost:3000`.

---

## 🔧 Project Structure

```
src/
├── components/       # Shared UI components (Navbar, etc.)
├── contexts/         # React contexts (Auth)
├── lib/
│   ├── firebase.ts   # Firebase app initialization
│   └── postsService.ts  # CRUD service (Firebase RTDB)
├── pages/
│   ├── Home.tsx      # Blog feed
│   ├── PostDetail.tsx# Single post + comments
│   ├── CreatePost.tsx# Admin: create post
│   ├── EditPost.tsx  # Admin: edit post
│   ├── AdminDashboard.tsx # Admin panel
│   └── Login.tsx     # Login page
└── App.tsx           # Routes & auth guards
```

---

## 🔐 Admin Access

To grant admin rights, set the target Firebase user's email as the admin in `AuthContext.tsx`:

```ts
const isAdmin = user?.email?.toLowerCase() === 'your-admin@email.com';
```

---

## 📦 Deployment

The project is deployed to **Firebase Hosting** via GitHub Actions.

To manually redeploy:

```bash
npm run build
npx firebase deploy --only hosting
```

---

## 📄 License

This project is for personal/portfolio use by **Paula Biando**.
