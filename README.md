# Smart College Asset Management System

A MERN web application to track college assets, their allocation, maintenance and condition.

## Features

- Role-based login and menu (Super Admin, Admin, Staff, Student)
- Asset management
- Asset allocation and returns, with overdue tracking
- Maintenance records
- Reservations and approval workflow
- QR tracking
- Warranty and lifecycle view
- Lost and damaged reporting
- Analytics, audit logs and user management
- Report export to Excel and PDF

## Tech Stack

- **Frontend:** React 18, React Router, Bootstrap, Recharts, jsPDF, SheetJS
- **Backend:** Node.js, Express, Mongoose, JWT, bcryptjs
- **Database:** MongoDB

## Project Structure

```
backend/     Express API (models, routes, middleware)
frontend/    React app (pages, components)
```

## Getting Started

### Requirements

- Node.js
- MongoDB running locally (or a MongoDB Atlas connection string)

### 1. Clone

```bash
git clone https://github.com/<your-username>/smart.git
cd smart
```

### 2. Backend

Create `backend/.env`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smartams
JWT_SECRET=your_secret_key
```

Then run:

```bash
cd backend
npm install
npm start
```

### 3. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm start
```

Open http://localhost:3000

> A new database has no users. Add a first Admin user before logging in.

## Screenshots

See the screenshots folder.

## Known Limitations

- API routes are not yet protected by token verification. Do not deploy publicly until this is fixed.
