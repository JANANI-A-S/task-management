import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Tasks from './pages/Tasks.jsx'

// <Routes> looks at the current URL and renders the first matching <Route>.
//
// The parent route (path="/") renders <Layout />. Child routes are nested
// inside it. Layout contains an <Outlet />, and React Router places the
// matching child page (Home or Tasks) at that spot.
//
//   URL "/"       -> Layout + Home   (index route = parent's own path)
//   URL "/tasks"  -> Layout + Tasks
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tasks" element={<Tasks />} />
      </Route>
    </Routes>
  )
}

export default App
