import { useEffect, useState } from 'react'

const API_URL = 'https://jsonplaceholder.typicode.com/todos'

function Tasks() {
  // useState stores data that, when changed, makes React re-render.
  const [tasks, setTasks] = useState([]) // the API response
  const [loading, setLoading] = useState(true) // show "Loading..." until done
  const [error, setError] = useState(null) // show a message if fetch fails

  // useEffect with [] runs once, right after the first render.
  // That is the right place to fetch data.
  useEffect(() => {
    // useEffect's callback can't be async itself, so we define an
    // async function inside and call it.
    const fetchTasks = async () => {
      try {
        const response = await fetch(API_URL) // wait for the HTTP response
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const data = await response.json() // wait for the body to be parsed
        setTasks(data) // save to state -> triggers a re-render with the data
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false) // runs on success AND failure
      }
    }

    fetchTasks()
  }, [])

  // Conditional rendering: return early for loading / error states.
  if (loading) {
    return <p className="text-slate-600">Loading tasks...</p>
  }

  if (error) {
    return <p className="text-red-600">Something went wrong: {error}</p>
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">Tasks</h1>
      <p className="mt-1 text-slate-600">{tasks.length} tasks loaded</p>

      <div className="mt-6 overflow-hidden rounded-xl bg-white shadow">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-semibold">ID</th>
              <th className="px-4 py-3 font-semibold">Task Title</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {/* .map() turns each task object into a table row.
                `key` helps React track each row efficiently. */}
            {tasks.map((task) => (
              <tr key={task.id} className="border-t border-slate-100">
                <td className="px-4 py-3 text-slate-500">{task.id}</td>
                <td className="px-4 py-3 text-slate-800">{task.title}</td>
                <td className="px-4 py-3">
                  {/* Conditional rendering with a ternary:
                      completed === true -> green badge, otherwise yellow */}
                  {task.completed ? (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                      Completed
                    </span>
                  ) : (
                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
                      Pending
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Tasks
