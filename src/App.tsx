import { useEffect, useState, type SubmitEvent } from 'react'
import './App.css'
import type { Task } from './types/task'
import { createTaskApi, getTasksApi } from './services/crudApi'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string>('')

  useEffect(() => {
    const load = async () => {
      setIsLoading(true)
      setErrorMessage('')
      try {
        const tasks = await getTasksApi()
        setTasks(tasks)
      } catch (error) {
        setErrorMessage('Failed to load tasks')
      } finally {
        setIsLoading(false)
      }
    }

    load()
  }, [])

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (trimmedTitle === '') return

    setErrorMessage('')
    try {
      const createdTask = await createTaskApi({ title: trimmedTitle })
      setTasks((prevTasks) => [...prevTasks, createdTask])
      setTitle('')
    } catch (error) {
      setErrorMessage('Failed to create task')
    }
  }

  return (
    <>
      <main>
        <h1>Todo List</h1>
        {isLoading && <p>Loading tasks...</p>}
        {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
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
              <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</span>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}

export default App
