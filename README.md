# Memory Diary – MERN Stack Emotional Journaling Platform

Memory Diary is a full-stack MERN web application that allows users to capture, organize, and relive their memories with mood emojis, music links, images, and customizable themes.

The application focuses on emotional design, smooth user experience, secure authentication, and protected routing.

---

## 🌐 Live Demo

https://memory-diary-opal.vercel.app

---

## 🚀 Features

### 🔓 Public Access
- Landing Page (Memory Diary Homepage)

### 🔐 Authentication
- Secure Login & Registration
- Google OAuth Integration
- Forgot Password & Reset Password
- Protected Routes
- Authentication Context API

### 📖 Diary Management
- Create Memory Entries
- Add Mood Emojis
- Attach Music Links
- Upload Images
- Timeline-Based Diary View
- Calendar-Based Navigation

### 🎨 Customization
- Theme Customization
- Animated Backgrounds
- Framer Motion Transitions
- Emoji Picker Integration
- Modern Gradient UI

### 📱 UI & Experience
- Mobile Friendly
- Clean Layout
- Smooth Route Navigation
- Loading Screen Animations

---

## 🛠️ Tech Stack

### Frontend
- React 19
- React Router DOM v7
- Context API
- Axios
- Tailwind CSS v4
- Framer Motion
- Emoji Picker React
- Lucide React
- Google OAuth
- Vite

### Backend (MERN Stack)
- Node.js
- Express.js
- MongoDB
- JWT Authentication

---

## 📂 Routing Structure

### Public Routes
- `/` – Memory Diary Homepage
- `/login` – Login
- `/register` – Register
- `/forgot-password`
- `/reset-password`

### Protected Routes
- `/diary` – Main Diary Dashboard
- `/add-entry` – Add Memory Entry
- `/calendar` – Calendar View
- `/images` – Image Gallery
- `/mood` – Mood Selection

---

## 🔐 Authentication Flow

- AuthProvider manages global auth state
- useAuth hook checks authentication
- ProtectedRoute restricts access
- PublicRoute redirects authenticated users
- JWT-based authentication system

---

## ⚙️ Installation (Frontend)

### 1. Clone Repository
```bash
git clone https://github.com/your-username/memory-diary.git

```
### 2. Navigate to Frontend
```bash
cd memory-diary/frontend

```

### 3. Install Dependencies
```bash
npm install

```

### 4. Start Development Server

```bash
npm run dev

```

### App runs at:

``bash

http://localhost:5173

````


