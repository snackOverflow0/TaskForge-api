# TaskForge API

A production-style backend API built with:

- NestJS
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Refresh Tokens
- Role-Based Access Control (RBAC)

---

# Features

## Authentication
- Register
- Login
- JWT Access Tokens
- Refresh Tokens
- Logout
- Password Hashing

## Authorization
- JWT Guards
- Roles Guard
- Admin-only routes
- Ownership authorization

## Projects
- Create project
- Get projects
- Update project
- Delete project

## Tasks
- Create task
- Assign task to project
- Update task
- Delete task
- Mark completed

## Advanced Querying
- Pagination
- Search
- Filtering
- Sorting

## Architecture
- Clean architecture
- DTO validation
- Reusable decorators
- Thin controllers
- Fat services
- Prisma relational architecture

---

# Tech Stack

- NestJS
- TypeScript
- Prisma
- PostgreSQL
- Passport JWT
- bcrypt

---

# Database Relations

User
└── Projects
     └── Tasks

---

# API Features

## Auth
- POST /auth/register
- POST /auth/login
- POST /auth/refresh
- POST /auth/logout

## Projects
- GET /projects
- POST /projects
- PATCH /projects/:id
- DELETE /projects/:id

## Tasks
- GET /tasks
- POST /tasks
- PATCH /tasks/:id
- DELETE /tasks/:id

---

# Query Examples

```http
GET /tasks?page=1
```

```http
GET /tasks?search=backend
```

```http
GET /tasks?completed=true
```

```http
GET /tasks?sort=asc
```

---

# Setup

## Install dependencies

```bash
npm install
```

## Setup environment variables

Create `.env`

```env
DATABASE_URL=""
JWT_SECRET=""
```

## Run Prisma migrations

```bash
npx prisma migrate dev
```

## Start server

```bash
npm run start:dev
```

---

# Author

Christopher Castelo