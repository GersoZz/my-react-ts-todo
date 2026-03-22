import { useEffect, useState, type SubmitEvent } from 'react'
import './App.css'
import type { Task } from './types/task'
import { createTaskApi, deleteTaskApi, getTasksApi, updateTaskApi } from './services/crudApi'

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

  const toggleTask = async (task: Task): Promise<void> => {
    setErrorMessage('')
    try {
      const updatedTask = await updateTaskApi(task.id, { completed: !task.completed })
      setTasks((prevTasks) => prevTasks.map((prevTask) => (prevTask.id === task.id ? updatedTask : prevTask)))
    } catch (error) {
      setErrorMessage('Failed to update task')
    }
  }

  const renameTask = async (task: Task): Promise<void> => {
    const newTitle = prompt('Enter a new title for the task')
    if (newTitle === null) return

    const trimmedTitle = newTitle.trim()
    if (trimmedTitle === '') return

    setErrorMessage('')
    try {
      const updatedTask = await updateTaskApi(task.id, { title: trimmedTitle })
      setTasks((prevTasks) => prevTasks.map((prevTask) => (prevTask.id === task.id ? updatedTask : prevTask)))
    } catch (error) {
      setErrorMessage('Failed to update task')
    }
  }

  const removeTask = async (taskId: number): Promise<void> => {
    setErrorMessage('')
    try {
      await deleteTaskApi(taskId)
      setTasks((prevTasks) => prevTasks.filter((prevTask) => prevTask.id !== taskId))
    } catch (error) {
      setErrorMessage('Failed to delete task')
    }
  }

  return (
    <main className="app-container">
      <section className="todo-card">
        <header className="todo-header">
          <h1>Todo List</h1>
          <p className="task-counter">Total tasks: {tasks.length}</p>
        </header>

        {isLoading && <p className="status-message">Loading tasks...</p>}
        {errorMessage && <p className="status-message error-message">{errorMessage}</p>}

        <form className="task-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Add a task"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span className={task.completed ? 'task-title completed' : 'task-title'}>{task.title}</span>
              <div className="task-actions">
                <button type="button" className="icon-btn" onClick={() => toggleTask(task)}>
                  {task.completed ? '✅' : '⬜'}
                </button>
                <button type="button" className="icon-btn" onClick={() => renameTask(task)}>
                  ✏️
                </button>
                <button type="button" className="icon-btn" onClick={() => removeTask(task.id)}>
                  🗑️
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
