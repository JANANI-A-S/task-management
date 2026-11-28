function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">
        Welcome to your Task Management Workspace
      </h1>
      <p className="mt-2 text-slate-600">
        Your simple dashboard to keep track of everything you need to get done.
      </p>

      <div className="mt-8 rounded-xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold text-slate-800">Getting started</h2>
        <p className="mt-1 text-slate-600">
          Open the <span className="font-medium">Tasks</span> page from the
          sidebar to see your task list.
        </p>
      </div>
    </div>
  )
}

export default Home
