# DevBoard

A modern developer-focused project management platform built with React, TypeScript, and Tailwind CSS.

DevBoard is a portfolio project inspired by modern project management tools such as Linear and Jira. It is designed to provide a realistic environment for managing software projects, issues, and development workflows while demonstrating modern frontend engineering practices.

🚧 DevBoard is currently a frontend-only application. Data is persisted locally using browser storage. A backend API is planned as a future phase.

## Features

### Project Management

- Create, edit, and delete projects
- Project descriptions and metadata
- Project progress tracking
- Project status management
- Start and target dates
- Project visibility settings
- Project search, filtering, and sorting

### Issue Management

- Create, edit, and delete issues
- Issue titles and descriptions
- Status management
- Priority levels
- Labels
- Assignees
- Due dates
- Issue detail views
- Issue search, filtering, and sorting

### Kanban Board

- Backlog
- Todo
- In Progress
- Done
- Drag-and-drop issue management
- Visual issue status updates

### Dashboard

- Project overview
- Progress statistics
- Issue statistics
- Recent issues
- Recent activity
- Quick actions

### Application Features

- Responsive design
- Mobile-friendly interface
- Light and dark themes
- Global search
- Command palette
- Notifications
- User profile
- Application settings
- Loading states
- Empty states
- Error states
- Success/error feedback

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React

### State & Data

- React state
- Local storage
- Mock data
- Service-layer architecture

### Forms & Validation

- React Hook Form
- Zod

### Testing

- Vitest
- React Testing Library
- Playwright

### Planned

- Zustand
- TanStack Query
- Node.js
- Express
- MongoDB
- GitHub API integration
- Authentication

## Architecture

DevBoard is being developed with a feature-oriented frontend architecture.

```text
src/
├── components/
│   ├── layout/
│   ├── ui/
│   ├── projects/
│   └── issues/
│
├── pages/
│   ├── Dashboard/
│   ├── Projects/
│   ├── Issues/
│   ├── Activity/
│   ├── Settings/
│   └── Profile/
│
├── data/
├── hooks/
├── services/
├── types/
└── utils/
