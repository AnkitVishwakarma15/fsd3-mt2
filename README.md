# Campus Facility Complaint Management System (`fsd3-mt2`)

A full-stack **MERN** web application built for the **Full Stack Development – MT2 Practical Examination** that allows students to submit campus facility complaints and enables tracking and status management through REST APIs backed by MongoDB.

## Tech Stack

- **Frontend:** React.js (Vite), React Router, Fetch API, CSS3
- **Backend:** Node.js, Express.js, Mongoose, CORS, dotenv
- **Database:** MongoDB (`CampusComplaintDB` → `complaints` collection)

## Features

### Module 1: Submit Complaint
- Form with validation for `studentName`, `rollNumber`, `email`, `category`, `location`, and `description`
- Supported categories: `Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`
- Automatically sets initial status to `Pending`

### Module 2: View and Manage Complaints
- Dashboard displaying **Total**, **Pending**, **In Progress**, and **Resolved** counts with status breakdown
- Complaints list table with **Search by Roll Number**, **Filter by Category**, and **Filter by Status**
- Inline status updates (`Pending`, `In Progress`, `Resolved`) and complaint deletion with confirmation
- Detailed Complaint view with timestamps (`createdAt`, `updatedAt`), full edit option, status management, and delete action
- Student Name & Roll Number displayed in the **footer of all frontend pages**

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   ├── _redirects
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## REST API Endpoints

### Complaint APIs
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/complaints` | Submit a new complaint (defaults status to `Pending`) |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=`, `?category=`, `?status=`) |
| `GET` | `/api/complaints/:id` | Get complaint details by ID |
| `PUT` | `/api/complaints/:id` | Update complaint details and/or status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |

### Dashboard API
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/dashboard` | Get complaint statistics (`total`, `pending`, `inProgress`, `resolved`) |

## Student Details

- **Name:** Ankit Vishwakarma
- **Roll Number:** 2500320100208

## Before Submitting

1. Verify your Name and Roll Number in `frontend/src/components/Footer.jsx`.
2. Never commit `node_modules/` or `.env` files to GitHub.

## Local Setup & Execution

### 1. Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (copy from `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusComplaintDB
FRONTEND_URL=http://localhost:5173
```

Run the backend server:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 2. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` (copy from `.env.example`):

```env
VITE_API_URL=http://localhost:5000/api
```

Run the frontend dev server:

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Deployment on Render

### Step 1: Prepare MongoDB Atlas
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, create a database user with username & password.
3. Under **Network Access**, add `0.0.0.0/0` (Allow Access from Anywhere).
4. Copy the connection string and replace `<password>` with your database user's password:
   ```text
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/CampusComplaintDB?retryWrites=true&w=majority
   ```

### Step 2: Deploy Backend as a Render Web Service
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URI` = your MongoDB Atlas connection string
  - `PORT` = `5000` (Render also assigns one automatically)
  - `FRONTEND_URL` = your deployed Render frontend URL (e.g. `https://fsd3-mt2-frontend.onrender.com`)

### Step 3: Deploy Frontend as a Render Static Site
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variable:**
  - `VITE_API_URL` = `https://<your-backend-service>.onrender.com/api`
- **Redirects / Rewrites Rule (IMPORTANT for React Router):**
  - **Source:** `/*`
  - **Destination:** `/index.html`
  - **Action:** `Rewrite`

## GitHub Push Instructions

From the project root directory (`fsd3-mt2/`):

```bash
git init
git add .
git commit -m "Initial commit: Campus Facility Complaint Management System"
git branch -M main
git remote add origin https://github.com/<your-username>/fsd3-mt2.git
git push -u origin main
```

Verify on GitHub that both `frontend/` and `backend/` folders and `README.md` are visible, and that `node_modules/` and `.env` are **not** uploaded.
