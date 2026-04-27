# Netflix Login Clone

A pixel-accurate Netflix login clone with React (Vite) frontend + Node.js/Express backend.

---

## 📁 Project Structure

```
netflix-login-backend/
  server.js         ← Express API server
  package.json

netflix-login-frontend/
  index.html
  vite.config.js
  package.json
  src/
    main.jsx
    App.jsx
    index.css
    components/
      LoginPage.jsx
      Dashboard.jsx
```

---

## 🚀 Getting Started

### 1. Start the Backend

```bash
cd netflix-login-backend
npm install
npm start
# Server runs at http://localhost:5000
```

### 2. Start the Frontend

```bash
cd netflix-login-frontend
npm install
npm run dev
# App runs at http://localhost:5173
```

---

## 🔐 Mock Credentials

| Email                | Password     | Name        |
|----------------------|--------------|-------------|
| user@netflix.com     | password123  | John Doe    |
| test@example.com     | test1234     | Jane Smith  |
| admin@netflix.com    | admin123     | Admin User  |

---

## ✅ Features

- **Frontend (React + Vite)**
  - Netflix-accurate UI with hero background
  - Floating label inputs (CSS only)
  - Real-time frontend validation
  - Axios API integration with loading state
  - Success redirect to Dashboard
  - Responsive design

- **Backend (Node.js + Express)**
  - `POST /api/login` endpoint
  - Mock credential validation
  - CORS configured for localhost:5173
  - Session token (base64) returned on success
  - Proper HTTP status codes (400, 401, 200)

---

## 🛠 Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | React 18, Vite 5        |
| Styling   | Plain CSS (Netflix spec)|
| HTTP      | Axios                   |
| Backend   | Node.js + Express 4     |
| Auth      | Mock static credentials |