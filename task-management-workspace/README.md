# Task Management Workspace

A basic task management app built with React, Vite, Tailwind CSS and React Router.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Structure

```
src/
├── components/
│   └── Layout.jsx   # sidebar + <Outlet />
├── pages/
│   ├── Home.jsx     # dashboard welcome
│   └── Tasks.jsx    # fetches and shows todos in a table
├── App.jsx          # <Routes> definition
├── main.jsx         # BrowserRouter + render
└── index.css        # Tailwind import
```

## How it works

- `main.jsx` wraps the app in `BrowserRouter`.
- `App.jsx` declares a parent route `/` that renders `Layout`, with two child routes: the index route (`Home`) and `tasks` (`Tasks`).
- `Layout.jsx` renders the sidebar with `NavLink`s and an `<Outlet />`; React Router drops the matching child page into the Outlet.
- `NavLink` gives an `isActive` flag, used to highlight the current sidebar item. `end` on the Home link stops it from matching every path.
- `Tasks.jsx` fetches https://jsonplaceholder.typicode.com/todos inside `useEffect` using `async/await`, stores the result with `useState`, and renders rows with `.map()`. A ternary shows Completed / Pending.

## Push to GitHub

```bash
git init
git add .
git commit -m "Task management workspace"
git branch -M main
git remote add origin https://github.com/<your-username>/task-management-workspace.git
git push -u origin main
```
