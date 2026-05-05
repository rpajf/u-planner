import { useState } from 'react'
import { type CreateTaskPayload, type Task } from '@/api/tasks'
import { api } from '@/lib/api'

interface UseCreateTaskResult {
  createTask: (payload: CreateTaskPayload) => Promise<Task>
  isLoading: boolean
  error: string | null
  reset: () => void
}

export const useCreateTask = (): UseCreateTaskResult => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createTask = async (payload: CreateTaskPayload): Promise<Task> => {
    setIsLoading(true)
    setError(null)
    try {
      const task = await api.post<Task, CreateTaskPayload>('/tasks', payload)
      return task
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const reset = () => setError(null)

  return { createTask, isLoading, error, reset }
}
