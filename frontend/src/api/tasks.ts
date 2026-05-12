import { api } from '@/lib/api'

export type TaskPriority = 'low' | 'medium' | 'high'
export type TaskStatus = 'new' | 'pending' | 'done'

export interface ChecklistItem {
  text: string
  checked: boolean
}

export interface Task {
  id: string
  title: string
  description?: string | null
  priority: TaskPriority
  status: TaskStatus
  startDate?: string | null
  dueDate?: string | null
  estimatedDate?: string | null
  parentTaskId?: string | null
  checklist: ChecklistItem[]
  userId: string
  createdAt: string
  updatedAt: string
}

export interface CreateTaskPayload {
  title: string
  description?: string | null
  priority: TaskPriority
  status: TaskStatus
  startDate?: string | null
  dueDate?: string | null
  estimatedDate?: string | null
  parentTaskId?: string | null
  checklist: ChecklistItem[]
  userId: string
}

export interface UpdateTaskPayload {
  title?: string
  description?: string | null
  priority?: TaskPriority
  status?: TaskStatus
  startDate?: string | null
  dueDate?: string | null
  estimatedDate?: string | null
  checklist?: ChecklistItem[]
}

export const tasksApi = {
  getAll: () =>
    api.get<Task[]>('/tasks'),

  getById: (id: string) =>
    api.get<Task>(`/tasks/${id}`),

  create: (payload: CreateTaskPayload) =>
    api.post<Task>('/tasks', payload),

  update: (id: string, payload: UpdateTaskPayload) =>
    api.put<Task>(`/tasks/${id}`, payload),
}
