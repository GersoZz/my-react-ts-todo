export interface CreateTaskDTO {
  title: string
}

export interface UpdateTaskDTO {
  title?: string
  completed?: boolean
}
