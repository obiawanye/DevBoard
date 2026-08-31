<<<<<<< HEAD
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
=======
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
>>>>>>> af6b65448e44304720892b742a189ee7ca4787c8
