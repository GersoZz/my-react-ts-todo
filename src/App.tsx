import { useEffect, useState, type SubmitEvent } from 'react'
import './App.css'
import type { Task } from './types/task'
import { loadTasks, saveTasks } from './services/taskStorage'

function App() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks())
  const [title, setTitle] = useState('')

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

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

  const toggleTask = (taskId: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, completed: !task.completed }
        } else {
          return task
        }
      }),
    )
  }

  const deleteTask = (taskId: number) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId))
  }

  const renameTask = (taskId: number) => {
    const newTitle = prompt('Enter new title for the task:')
    if (newTitle === null) return

    const trimmedTitle = newTitle.trim()
    if (trimmedTitle === '') return

    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, title: trimmedTitle }
        } else {
          return task
        }
      }),
    )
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
              <span
                style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
                onDoubleClick={() => renameTask(task.id)}
              >
                {task.title}
              </span>
              <button type="button" onClick={() => toggleTask(task.id)}>
                {task.completed ? '✅' : '⬜'}
              </button>
              <button type="button" onClick={() => renameTask(task.id)}>
                ✏️
              </button>
              <button type="button" onClick={() => deleteTask(task.id)}>
                🗑️
              </button>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}

export default App
