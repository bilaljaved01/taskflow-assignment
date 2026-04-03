
# TaskFlow – Assignment Submission

This project is a full-stack task management app built as part of the assignment.
The goal was to build a simple but real production-style app with authentication, CRUD operations, and a working frontend.

I intentionally kept the project simple and practical instead of over-engineering it.

---

## What the project is

TaskFlow is a personal task manager where each user can:

* Sign up and log in
* Create tasks
* Edit tasks
* Delete tasks
* Mark tasks completed
* Search and filter tasks
* See basic task stats

Each user only sees their own tasks.

---

## Tech stack used

Frontend:

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Axios
* React Hot Toast

Backend:

* Node.js
* Express
* Prisma ORM
* SQLite database
* JWT authentication (access + refresh tokens)

---

## How to run the project

Clone the repo and follow the steps.

### Backend setup

```bash
cd taskflow/backend
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Backend runs on:
[http://localhost:3001](http://localhost:3001)

---

### Frontend setup

```bash
cd taskflow/frontend
npm install
npm run dev
```

Frontend runs on:
[http://localhost:3000](http://localhost:3000)

---

## Environment variables

Create a `.env` file inside **backend** folder.

Example:

```
DATABASE_URL="file:./dev.db"
JWT_ACCESS_SECRET="access_secret_here"
JWT_REFRESH_SECRET="refresh_secret_here"
```

No env file is needed for frontend.

---

## Database

I used SQLite because it keeps the project easy to run locally and doesn’t require external setup.

Prisma schema includes 3 models:

* User
* Task
* RefreshToken

Relationships:

* One user → many tasks
* One user → many refresh tokens

Database is created automatically when you run:

```
npx prisma db push
```

---

## Features implemented (requirement checklist)

Below is exactly how I completed each requirement.

### Authentication system

Requirement: User must be able to register and login.

What I did:

* Implemented register and login APIs using JWT.
* Passwords are hashed before saving.
* Access token is used for API requests.
* Refresh token stored in DB for session persistence.

---

### Protected routes

Requirement: Only logged in users should access tasks.

What I did:

* Created auth middleware in backend.
* Frontend auth context stores user and tokens.
* Dashboard redirects to login if user not authenticated.

---

### CRUD for tasks

Requirement: User can create, read, update and delete tasks.

What I did:

* POST /tasks → create task
* GET /tasks → list tasks with pagination
* PATCH /tasks/:id → update task
* DELETE /tasks/:id → delete task

All routes are user-scoped using userId from token.

---

### Task completion toggle

Requirement: Mark task as completed.

What I did:

* Added `/tasks/:id/toggle` endpoint.
* Status switches between `pending` and `completed`.

---

### Search & filtering

Requirement: User can filter tasks.

What I did:

* Backend supports query params:

  * status filter
  * search by title
  * pagination
* Frontend has tabs and debounced search input.

---

### Pagination

Requirement: Tasks should be paginated.

What I did:

* Backend returns pagination object:

  * page
  * total
  * totalPages
* Frontend has next/prev navigation.

---

### Task statistics

Requirement: Show simple stats.

What I did:

* Dashboard shows:

  * Total tasks
  * Pending tasks
  * Completed tasks
* Stats fetched using lightweight API calls.

---

### Refresh token session handling

Requirement: Maintain login session.

What I did:

* Refresh tokens stored in DB.
* Frontend automatically refreshes access token when expired.

---

### UI requirement

Requirement: Simple usable UI.

What I did:

* Built minimal dark UI with Tailwind.
* Added modals for create/edit.
* Added confirmation dialog for delete.
* Added loading states and toasts.

---

## Project structure

```
taskflow/
  backend/
    src/
    prisma/
  frontend/
    app/
    components/
    lib/
```

Separated frontend and backend to simulate real production structure.

---

## Notes

This project is not meant to be huge or over complicated.
The focus was correctness, clean structure, and working full-stack flow.

If I had more time, I would add:

* Docker setup
* Unit tests
* Role based access
* Deployment

---

## Final

Everything runs locally with the commands provided above.
No external services are required.

Thanks for reviewing the assignment 🙏
