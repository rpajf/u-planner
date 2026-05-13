import { type CreateTaskPayload, type UpdateTaskPayload, type Task } from '@/api/tasks'
import { api } from '@/lib/api'

const getAllTasks = async () => {
  return api.get<Task[]>('/tasks')
}

const createTask = async (payload: CreateTaskPayload) => {
  return api.post<Task, CreateTaskPayload>('/tasks', payload)
}

const updateTask = async (id: string, payload: UpdateTaskPayload) => {
  return api.put<Task, UpdateTaskPayload>(`/tasks/${id}`, payload)
}

const deleteTask = async (id: string) => {
  return api.delete(`/tasks/${id}`)
}

export const tasksService = {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
}
