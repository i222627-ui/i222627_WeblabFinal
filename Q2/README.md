# Library Management System - Backend

Backend API for PageTurner Inc. Library Management System built with **Node.js**, **Express**, and **MongoDB**.

## Tech Stack

- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Role-Based Authorization (Member, Librarian, Admin)
- MVC Architecture

## Setup

### Prerequisites

- Node.js (v18+)
- MongoDB running locally **or** a MongoDB Atlas connection string

### Local MongoDB (no internet / university WiFi required)

If Atlas keeps failing on university WiFi, use **local MongoDB** instead:

1. Download **MongoDB Community Server**: https://www.mongodb.com/try/download/community  
2. Install → check **"Install MongoDB as a Service"** → finish  
3. In `.env`, replace `MONGO_URI` with:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/library_management
   ```
4. Run `npm run seed` then `npm start`

The assignment only requires MongoDB — local install is fully acceptable.

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and update if needed:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
```

### Seed Database

```bash
npm run seed
```

### Pre-seeded Accounts

| Role      | Email                 | Password    |
|-----------|-----------------------|-------------|
| Admin     | admin@library.com     | Admin@1234  |
| Librarian | librarian@library.com | Lib@1234    |

### Start Server

```bash
npm start
# or for development
npm run dev
```

Server runs on **http://localhost:5000**

## API Endpoints

### Authentication (All Users)

| Method | Endpoint            | Description          | Auth |
|--------|---------------------|----------------------|------|
| POST   | /api/auth/register  | Member registration  | No   |
| POST   | /api/auth/login     | User login           | No   |
| GET    | /api/auth/profile   | Get own profile      | Yes  |
| PATCH  | /api/auth/profile   | Update own profile   | Yes  |

### Books (All Users)

| Method | Endpoint    | Description              | Auth |
|--------|-------------|--------------------------|------|
| GET    | /api/books  | Search / list all books  | Yes  |

Query params: `search`, `genre`, `author`, `page`, `limit`

### Borrowing (Member)

| Method | Endpoint                  | Description              | Auth   |
|--------|---------------------------|--------------------------|--------|
| POST   | /api/borrow               | Borrow a book            | Member |
| GET    | /api/borrow               | View own borrow history  | Member, Librarian |
| PATCH  | /api/borrow/:id/return    | Return a borrowed book   | Member, Librarian |
| PATCH  | /api/borrow/:id/renew     | Renew borrowing period   | Member |

### Catalog (Librarian / Admin)

| Method | Endpoint            | Description         | Auth              |
|--------|---------------------|---------------------|-------------------|
| POST   | /api/catalog        | Add a new book      | Librarian, Admin  |
| PATCH  | /api/catalog/:id    | Update book details | Librarian, Admin  |
| DELETE | /api/catalog/:id    | Delete a book       | Admin             |

### Members (Librarian / Admin)

| Method | Endpoint                    | Description                | Auth              |
|--------|-----------------------------|----------------------------|-------------------|
| GET    | /api/members                | View all members           | Librarian, Admin  |
| PATCH  | /api/members/:id/status     | Suspend or activate member | Admin             |

### Overdue (Librarian / Admin)

| Method | Endpoint              | Description                  | Auth              |
|--------|-----------------------|------------------------------|-------------------|
| GET    | /api/borrow/overdue   | View all overdue borrowings  | Librarian, Admin  |

## Authentication

Include JWT token in the `Authorization` header:

```
Authorization: Bearer <your_token>
```

## Error Responses

| Code | Description                    |
|------|--------------------------------|
| 400  | Bad Request / Validation Error |
| 401  | Unauthorized (no/invalid token)|
| 403  | Forbidden (insufficient role)  |
| 404  | Resource Not Found             |

## Project Structure

```
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── bookController.js
│   ├── borrowController.js
│   ├── catalogController.js
│   └── memberController.js
├── middleware/
│   ├── auth.js
│   ├── errorHandler.js
│   ├── roles.js
│   └── validate.js
├── models/
│   ├── Book.js
│   ├── Borrow.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   ├── bookRoutes.js
│   ├── borrowRoutes.js
│   ├── catalogRoutes.js
│   └── memberRoutes.js
├── validators/
│   ├── authValidators.js
│   ├── borrowValidators.js
│   └── catalogValidators.js
├── seed.js
├── server.js
└── package.json
```
