export type TaskPriority = 'low' | 'medium' | 'high'
export type TaskStatus = 'new' | 'pending' | 'done'

export type Task = {
  id: string
  title: string
  description: string | null
  priority: TaskPriority
  status: TaskStatus
  dueDate: Date | null
  estimatedDate: Date | null
  userId: string
  createdAt: Date
  updatedAt: Date
}

export type CreateTaskInput = Pick<Task, 'title' | 'description' | 'priority' | 'status' | 'dueDate' | 'estimatedDate' | 'userId'>
export type UpdateTaskInput = Partial<Pick<Task, 'title' | 'description' | 'priority' | 'status' | 'dueDate' | 'estimatedDate'>>
