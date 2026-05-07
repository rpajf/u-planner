import { useState, useEffect } from 'react'
import { type Task } from '@/api/tasks'
import { tasksService } from '@/services/tasks'

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    tasksService.getAllTasks()
      .then((data) => setTasks(data as Task[]))
      .catch((err) => setError(err instanceof Error ? err.message : 'Something went wrong'))
      .finally(() => setIsLoading(false))
  }, [])

  return { tasks, isLoading, error }
}
