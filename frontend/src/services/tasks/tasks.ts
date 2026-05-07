import { type CreateTaskPayload, type Task } from '@/api/tasks'
import { api } from '@/lib/api'

const getAllTasks = async () => {
  return api.get<Task[]>('/tasks')
}

const createTask = async (payload: CreateTaskPayload) => {
  return api.post<Task, CreateTaskPayload>('/tasks', payload)
}

export const tasksService = {
  getAllTasks,
  createTask,
}
