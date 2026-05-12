export type TaskPriority = 'low' | 'medium' | 'high'
export type TaskStatus = 'new' | 'pending' | 'done'

export type ChecklistItem = {
  text: string
  checked: boolean
}

export type Task = {
  id: string
  title: string
  description: string | null
  priority: TaskPriority
  parentTaskId: string | null
  status: TaskStatus
  dueDate: Date | null
  startDate: Date | null
  estimatedDate: Date | null
  checklist: ChecklistItem[]
  userId: string
  createdAt: Date
  updatedAt: Date
}

export type CreateTaskInput = Pick<Task, 'title' | 'description' | 'priority' | 'status' | 'dueDate' | 'estimatedDate' | 'userId' | 'startDate' | 'checklist'> & {
  parentTaskId?: string | null
}
export type UpdateTaskInput = Partial<Pick<Task, 'title' | 'description' | 'priority' | 'status' | 'dueDate' | 'estimatedDate' | 'startDate' | 'checklist'>>
