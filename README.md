# TaskFlow Pro – Advanced To-Do & Productivity Manager

## Live Demo

**Live Application:** [https://taskflow-pro-hwcz.onrender.com](https://taskflow-pro-hwcz.onrender.com)

**Source Code:** [github.com/aishwaryagangaraj-web/TaskFlow-Pro](https://github.com/aishwaryagangaraj-web/TaskFlow-Pro)

**Demo Credentials**

| Username | Password |
|---|---|
| `demo` | `DemoPass123!` |

Hosted on [Render](https://render.com/).

[![Python](https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![Django](https://img.shields.io/badge/Django-5.2-0C4B33?logo=django&logoColor=white)](https://www.djangoproject.com/)
[![Django REST Framework](https://img.shields.io/badge/Django_REST_Framework-3.16-A30000?logo=django&logoColor=white)](https://www.django-rest-framework.org/)
[![Render Deployment](https://img.shields.io/badge/Deployment-Render-46E3B7?logo=render&logoColor=white)](https://taskflow-pro-hwcz.onrender.com)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=111827)
![SQLite](https://img.shields.io/badge/Database-SQLite-003B57?logo=sqlite&logoColor=white)
![Status](https://img.shields.io/badge/Status-Active-22C55E)

TaskFlow Pro is a full-stack productivity application for organizing tasks, monitoring deadlines, and understanding personal work patterns. It combines a Django REST API with a responsive vanilla JavaScript interface, providing secure user-specific task management, dashboard statistics, analytics charts, advanced filtering, and a polished dark/light experience.

The project demonstrates practical full-stack development skills including authentication, REST API design, relational data modeling, responsive interface design, frontend-backend integration, validation, permissions, and data visualization.

## Table of Contents

- [Live Demo](#live-demo)
- [Project Highlights](#project-highlights)
- [Project Overview](#project-overview)
- [Aim of the Project](#aim-of-the-project)
- [Architecture Overview](#architecture-overview)
- [Features Showcase](#features-showcase)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Portfolio Value](#portfolio-value)
- [Folder Structure](#folder-structure)
- [Backend API Endpoints](#backend-api-endpoints)
- [Database Models](#database-models)
- [Run Locally on Windows](#run-locally-on-windows)
- [Screenshots](#screenshots)
- [Demo Video](#demo-video)
- [Deployment](#deployment)
- [Resume Project Description](#resume-project-description)
- [Future Enhancements](#future-enhancements)
- [Internship Submission](#internship-submission)
- [Author](#author)

## Project Highlights

- ✅ Full-stack Django application
- ✅ User authentication and authorization
- ✅ Task CRUD operations
- ✅ Dashboard analytics
- ✅ Search and filtering
- ✅ Dark/light mode
- ✅ Responsive design
- ✅ REST API integration
- ✅ Cloud deployment on Render

## Project Overview

TaskFlow Pro gives each registered user a private productivity workspace. Users can create and manage tasks, assign priorities and categories, track deadlines, search and filter their work, and review live productivity statistics from a centralized dashboard.

The frontend is served by Django and communicates with the backend through REST APIs. Django session authentication and CSRF protection secure state-changing requests, while ownership permissions prevent users from accessing another user's tasks.

## Aim of the Project

The project aims to build a practical, secure, and user-friendly productivity system that helps users:

- Convert goals and responsibilities into structured, actionable tasks.
- Identify urgent and high-priority work quickly.
- Monitor pending, completed, and overdue tasks from one dashboard.
- Analyze productivity through meaningful visual summaries.
- Access a consistent experience across desktop, tablet, and mobile devices.

From an engineering perspective, the project showcases the implementation of a complete CRUD workflow, RESTful architecture, authentication, authorization, database relationships, asynchronous frontend communication, and responsive UI development.

## Architecture Overview

TaskFlow Pro uses a clear client-server architecture. Django serves the frontend pages, exposes the REST API, handles authentication and authorization, and persists application data.

| Layer | Technologies | Responsibility |
|---|---|---|
| Frontend | HTML, CSS, JavaScript, Chart.js | Responsive interface, API requests, theme management, and analytics visualization |
| Backend | Python, Django, Django REST Framework | Routing, business logic, authentication, validation, permissions, and REST endpoints |
| Database | SQLite | Relational storage for users and tasks |
| Deployment | Render | Cloud application hosting, build execution, migrations, and static asset delivery |

## Features Showcase

| Area | Capabilities |
|---|---|
| Authentication | User registration and user login |
| Task management | Task creation, editing, deletion, and completion tracking |
| Analytics | Dashboard analytics and progress tracking |
| Organization | Search and filtering |
| Experience | Dark mode and a responsive UI |

## Key Features

### Authentication and Security

- User registration, login, and logout.
- Django session-based authentication.
- CSRF-protected authentication and data-modification requests.
- Protected dashboard and task pages.
- Per-user task ownership and object-level permissions.

### Task Management

- Create, view, update, and delete tasks.
- Mark tasks as completed or return them to pending status.
- Store a title, description, priority, status, category, and due date.
- Automatic created and updated timestamps.
- Automatic overdue detection for unfinished tasks.

### Search and Organization

- Search by task title or description.
- Filter by status, priority, and category.
- Sort by due date, creation date, or title.
- Clear visual badges for task state and importance.

### Productivity Dashboard

- Total, pending, completed, overdue, and high-priority task counts.
- Task completion percentage and animated progress display.
- Recently updated tasks.
- Completed vs. pending status chart.
- Priority distribution chart.
- Category-wise task chart.

### User Experience

- Premium responsive SaaS dashboard interface.
- Light and dark themes saved in `localStorage`.
- Responsive sidebar navigation.
- Task creation and editing modal.
- Toast notifications, loading indicators, validation feedback, and empty states.
- Mobile, tablet, laptop, and desktop layouts.

### Developer Features

- Django admin integration.
- SQLite database for straightforward local development.
- Initial database migration included.
- Idempotent demo-data management command.
- Clean separation between authentication, tasks, analytics, and frontend concerns.

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | HTML5 | Semantic page structure |
| Styling | CSS3 | Responsive layouts, variables, animations, and themes |
| Frontend logic | Vanilla JavaScript | API communication and interactive UI behavior |
| Charts | Chart.js CDN | Dashboard data visualization |
| Backend | Python 3.11+ | Application runtime |
| Web framework | Django 5.2 | Routing, authentication, ORM, templates, and admin |
| REST API | Django REST Framework 3.16 | Serialization, API views, permissions, and routing |
| Database | SQLite | Local relational data storage |
| Authentication | Django sessions | Secure browser authentication |

## Portfolio Value

TaskFlow Pro demonstrates an end-to-end understanding of modern web application development:

- **Backend development:** Organizes business logic across focused Django applications and uses the ORM for reliable data access.
- **REST APIs:** Provides authenticated, serialized CRUD and analytics endpoints through Django REST Framework.
- **Database design:** Models user-owned tasks with relational integrity, indexed query paths, timestamps, and structured status fields.
- **Authentication:** Implements registration, session-based login/logout, CSRF protection, protected views, and object-level authorization.
- **Frontend integration:** Connects a responsive vanilla JavaScript interface to backend APIs with validation, feedback states, and Chart.js analytics.
- **Deployment:** Configures environment-based settings, production static-file serving, database migrations, Gunicorn, and Render hosting.
- **Full-stack engineering:** Brings the database, backend, API, interface, security, and production deployment together as one working product.

## Folder Structure

```text
TaskFlow-Pro/
|-- accounts/
|   |-- apps.py
|   |-- serializers.py
|   |-- urls.py
|   `-- views.py
|-- dashboard/
|   |-- apps.py
|   |-- urls.py
|   `-- views.py
|-- tasks/
|   |-- management/commands/seed_demo.py
|   |-- migrations/0001_initial.py
|   |-- admin.py
|   |-- apps.py
|   |-- models.py
|   |-- permissions.py
|   |-- serializers.py
|   |-- urls.py
|   `-- views.py
|-- taskflow_project/
|   |-- settings.py
|   |-- urls.py
|   |-- views.py
|   |-- asgi.py
|   `-- wsgi.py
|-- frontend/
|   |-- css/style.css
|   |-- js/
|   |   |-- api.js
|   |   |-- auth.js
|   |   |-- dashboard.js
|   |   |-- tasks.js
|   |   `-- theme.js
|   |-- index.html
|   |-- login.html
|   |-- register.html
|   |-- dashboard.html
|   `-- tasks.html
|-- .gitignore
|-- build.sh
|-- manage.py
|-- requirements.txt
`-- README.md
```

## Backend API Endpoints

All protected endpoints require an authenticated Django session. State-changing browser requests also require a valid CSRF token.

### Authentication

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| `POST` | `/api/auth/register/` | Public | Register a user and start a session |
| `POST` | `/api/auth/login/` | Public | Authenticate a user and start a session |
| `POST` | `/api/auth/logout/` | Required | End the current session |
| `GET` | `/api/auth/user/` | Required | Return the authenticated user's profile |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/tasks/` | List the authenticated user's tasks |
| `POST` | `/api/tasks/` | Create a task |
| `GET` | `/api/tasks/<id>/` | Retrieve an owned task |
| `PUT` | `/api/tasks/<id>/` | Replace an owned task |
| `PATCH` | `/api/tasks/<id>/` | Partially update an owned task |
| `DELETE` | `/api/tasks/<id>/` | Delete an owned task |
| `PATCH` | `/api/tasks/<id>/complete/` | Mark a task completed or pending |

The task list supports the following query parameters:

| Parameter | Example | Description |
|---|---|---|
| `search` | `?search=report` | Search task titles and descriptions |
| `status` | `?status=in_progress` | Filter by `pending`, `in_progress`, or `completed` |
| `priority` | `?priority=high` | Filter by `low`, `medium`, or `high` |
| `category` | `?category=work` | Filter by `work`, `study`, `personal`, or `other` |
| `ordering` | `?ordering=due_date` | Sort by `due_date`, `-due_date`, `created_at`, `-created_at`, `title`, or `-title` |

Parameters can be combined:

```text
/api/tasks/?search=project&status=pending&priority=high&ordering=due_date
```

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/dashboard/stats/` | Return task counts, progress percentage, chart distributions, and recent tasks |

## Database Models

### User

TaskFlow Pro uses Django's built-in `User` model for account credentials and profile information. It provides usernames, password hashing, email addresses, names, sessions, and Django admin compatibility.

### Task

The `Task` model represents a unit of work owned by one user.

| Field | Type | Description |
|---|---|---|
| `id` | `BigAutoField` | Primary key generated by Django |
| `owner` | `ForeignKey(User)` | User who owns the task; deleting the user deletes their tasks |
| `title` | `CharField(180)` | Required task title |
| `description` | `TextField` | Optional detailed notes |
| `priority` | `CharField` | `low`, `medium`, or `high`; defaults to `medium` |
| `status` | `CharField` | `pending`, `in_progress`, or `completed`; defaults to `pending` |
| `category` | `CharField` | `work`, `study`, `personal`, or `other`; defaults to `personal` |
| `due_date` | `DateTimeField` | Optional task deadline |
| `created_at` | `DateTimeField` | Automatically recorded creation time |
| `updated_at` | `DateTimeField` | Automatically updated modification time |

The model includes indexes on `(owner, status)` and `(owner, due_date)` to improve common dashboard and filtering queries. Its `is_overdue` property reports whether an unfinished task has passed its deadline.

## Run Locally on Windows

### Prerequisites

- Windows 10 or Windows 11.
- Python 3.11 or newer.
- PowerShell.
- Internet access for the initial dependency installation and CDN assets.

When installing Python, enable **Add Python to PATH**. Confirm the installation:

```powershell
py --version
```

### 1. Open the project directory

```powershell
cd "C:\Users\HP\Desktop\folders\TechnoHacks Solutions\TaskFlow-Pro"
```

### 2. Create and activate a virtual environment

```powershell
py -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 4. Apply database migrations

```powershell
python manage.py migrate
```

### 5. Create an administrator account

```powershell
python manage.py createsuperuser
```

### 6. Optional: load demonstration data

```powershell
python manage.py seed_demo
```

The default demonstration credentials are:

```text
Username: demo
Password: DemoPass123!
```

Custom demo credentials can also be supplied:

```powershell
python manage.py seed_demo --username aishwarya --password "StrongPassword123!"
```

### 7. Verify and start the server

```powershell
python manage.py check
python manage.py runserver
```

Open the application at <http://127.0.0.1:8000/>.

| Page | Local URL |
|---|---|
| Landing page | <http://127.0.0.1:8000/> |
| Register | <http://127.0.0.1:8000/register/> |
| Login | <http://127.0.0.1:8000/login/> |
| Dashboard | <http://127.0.0.1:8000/dashboard/> |
| Tasks | <http://127.0.0.1:8000/tasks/> |
| Django admin | <http://127.0.0.1:8000/admin/> |

The frontend must be opened through Django. Opening the HTML files directly will not provide authenticated API access.

## Screenshots

The following paths are reserved for final portfolio screenshots:

| View | Screenshot path |
|---|---|
| Landing page | `docs/screenshots/landing-page.png` |
| Login page | `docs/screenshots/login-page.png` |
| Productivity dashboard | `docs/screenshots/dashboard.png` |
| Task management | `docs/screenshots/tasks.png` |
| Dark mode | `docs/screenshots/dark-mode.png` |

## Demo Video

Demo video link will be added after LinkedIn publication.

**Live Application:** [https://taskflow-pro-hwcz.onrender.com](https://taskflow-pro-hwcz.onrender.com)

## Deployment

TaskFlow Pro is deployed on Render and is publicly available at [https://taskflow-pro-hwcz.onrender.com](https://taskflow-pro-hwcz.onrender.com).

The deployment uses:

- Gunicorn as the production WSGI server.
- WhiteNoise for production static-file delivery.
- Environment variables for `SECRET_KEY`, `DEBUG`, and `DATABASE_URL`.
- An automated build script for dependency installation, static collection, migrations, and demo-data seeding.
- Render for cloud hosting and continuous deployment.

### Render Configuration

| Setting | Value |
|---|---|
| Build command | `bash build.sh` |
| Start command | `gunicorn taskflow_project.wsgi:application` |
| Live URL | [taskflow-pro-hwcz.onrender.com](https://taskflow-pro-hwcz.onrender.com) |

Required production environment variables:

| Variable | Description |
|---|---|
| `SECRET_KEY` | Strong, private Django secret key |
| `DEBUG` | Set to `False` in production |
| `DATABASE_URL` | Render database connection URL when a managed database is used |

Production deployment practices:

- Keep `SECRET_KEY` in an environment variable.
- Keep `DEBUG = False`.
- Configure production `ALLOWED_HOSTS` and trusted CSRF origins when adding domains.
- Use secure session and CSRF cookies over HTTPS.
- Use a managed PostgreSQL database when persistent production storage is required.
- Collect and serve static files through WhiteNoise.
- Run the application through Gunicorn.
- Run migrations during deployment.
- Never commit production secrets or database credentials.

## Resume Project Description

### TaskFlow Pro – Advanced To-Do & Productivity Manager

Developed and deployed a full-stack productivity management platform using Python, Django, Django REST Framework, HTML, CSS, JavaScript, SQLite, and Render. Implemented authentication, task CRUD operations, dashboard analytics, search/filter functionality, responsive UI, dark mode, and cloud deployment.

## Future Enhancements

- Email verification and password-reset workflows.
- JWT authentication for standalone mobile or external clients.
- Recurring tasks and reusable task templates.
- Subtasks, checklists, labels, and file attachments.
- Calendar and drag-and-drop Kanban views.
- Reminder notifications through email or browser push notifications.
- Team workspaces, task assignment, and collaboration comments.
- Productivity streaks and weekly/monthly reports.
- Data export to CSV or PDF.
- PostgreSQL-backed production deployment and automated CI testing.

## Internship Submission

This project was developed as an internship submission for **TechnoHacks**. It demonstrates the practical application of full-stack web development concepts through a complete productivity-management system built with Django REST Framework and vanilla frontend technologies.

The implementation focuses on clean architecture, secure user-specific data access, REST API integration, responsive design, practical error handling, and a professional user experience suitable for technical evaluation and portfolio presentation.

## Author

**Aishwarya Gangaraj**

Full-Stack Web Development Intern  
Project: **TaskFlow Pro - Advanced To-Do & Productivity Manager**

---

If this project is useful, consider starring the repository and sharing feedback.
