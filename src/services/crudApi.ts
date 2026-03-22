import type { CreateTaskDTO, UpdateTaskDTO } from '../types/crudApi'
import type { Task } from '../types/task'

const BASE_URL = 'https://gersonzz.xyz/test-crud'

const assertOk = async (response: Response): Promise<void> => {
  if (response.ok) return

  let message = `HTTP ${response.status}`
  try {
    const data: unknown = await response.json()
    if (
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof (data as { message: unknown }).message === 'string'
    ) {
      message = (data as { message: string }).message
    }
  } catch {
    // sin body parseable
  }

  throw new Error(message)
}

export const getTasksApi = async (): Promise<Task[]> => {
  const response = await fetch(`${BASE_URL}/tasks`)

  await assertOk(response)

  const data: unknown = await response.json()
  return data as Task[]
}

export const createTaskApi = async (payload: CreateTaskDTO): Promise<Task> => {
  const response = await fetch(`${BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  await assertOk(response)

  const data: unknown = await response.json()
  return data as Task
}

export const updateTaskApi = async (taskId: number, payload: UpdateTaskDTO): Promise<Task> => {
  const response = await fetch(`${BASE_URL}/tasks/${taskId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  await assertOk(response)

  const data: unknown = await response.json()
  return data as Task
}

export const deleteTaskApi = async (taskId: number): Promise<void> => {
  const response = await fetch(`${BASE_URL}/tasks/${taskId}`, {
    method: 'DELETE',
  })

  await assertOk(response)
}
