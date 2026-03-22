import { useState, type SubmitEvent } from 'react'
import './App.css'
import type { Task } from './types/task'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (trimmedTitle === '') return

    const newTask: Task = {
      id: Date.now(),
      title: trimmedTitle,
      completed: false,
    }

    setTasks((prevTasks) => [...prevTasks, newTask])
    setTitle('')
  }

  return (
    <>
      <main>
        <h1>Todo List</h1>
        <p>Total tasks: {tasks.length}</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Add a task"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.title} {task.completed ? '✅' : '⬜'}
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}

export default App
