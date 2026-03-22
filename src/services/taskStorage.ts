import type { Task } from '../types/task'

const STORAGE_KEY = 'my-react-ts-todo-tasks'

export const saveTasks = (tasks: Task[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export const loadTasks = (): Task[] => {
  const rawTasks = localStorage.getItem(STORAGE_KEY)
  if (!rawTasks) return []

  const parsedData: unknown = JSON.parse(rawTasks)

  if (!Array.isArray(parsedData)) return []

  return parsedData
}
