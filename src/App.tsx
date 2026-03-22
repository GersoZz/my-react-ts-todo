import { useState } from 'react'
import './App.css'
import type { Task } from './types/task'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])

  return (
    <>
      <main>
        <h1>Todo List</h1>
        <p>Total tasks: {tasks.length}</p>
      </main>
    </>
  )
}

export default App
