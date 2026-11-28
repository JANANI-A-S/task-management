import { NavLink, Outlet } from 'react-router-dom'

// NavLink passes an `isActive` flag to its className function.
// isActive is true when the current URL matches the link's `to` path,
// which is how the active sidebar item gets highlighted.
//
// `end` on the Home link is important: without it, "/" would match every
// URL (because every path starts with "/") and Home would stay highlighted
// even on /tasks.
const linkClasses = ({ isActive }) =>
  `block rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-indigo-600 text-white'
      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
  }`

function Layout() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar: stays on screen for every page */}
      <aside className="w-56 shrink-0 bg-slate-800 p-4">
        <h2 className="mb-6 px-2 text-lg font-bold text-white">TaskSpace</h2>
        <nav className="flex flex-col gap-1">
          <NavLink to="/" end className={linkClasses}>
            Home
          </NavLink>
          <NavLink to="/tasks" className={linkClasses}>
            Tasks
          </NavLink>
        </nav>
      </aside>

      {/* Main area: <Outlet /> is a placeholder where the matched child
          route (Home or Tasks) is rendered. */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
