# TaskFlow — Task Management System

A responsive task management web application built for the internship Task 2 assignment.

## Features
- Demo sign-in and sign-out
- Create, view, edit, complete/reopen, and delete tasks
- Task priority (high / medium / low), category, description, and due date
- Search tasks and filter by status or priority
- Overview cards for total, pending, completed, and overdue tasks
- Responsive layout for desktop and mobile
- Automatic local saving using browser localStorage

## Run locally
This is a static HTML app and does not need a database or build step. Open `index.html` in a browser, or run a local server:

```bash
python -m http.server 8000
```

Then open http://localhost:8000/task-management-system/ if serving from the repository root, or http://localhost:8000 if serving this folder directly.

## Demo account
Enter any valid email address and a non-empty password.

## Important prototype note
Authentication and task data are stored locally in the browser. This is a functional front-end prototype, not production-secure authentication or multi-user persistence. For a production full-stack version, replace demo sign-in with server-side authentication, store tasks in a database, and enforce authorization in API routes. Optional real-time updates can be added with WebSockets.
