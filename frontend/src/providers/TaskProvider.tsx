import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { type Task, type CreateTaskPayload, type UpdateTaskPayload } from '@/api/tasks'
import { tasksService } from '@/services/tasks'

type State = {
  tasks: Task[]
  isLoading: boolean
  error: string | null
}

type Action =
  | { type: 'LOADING' }
  | { type: 'SUCCESS'; tasks: Task[] }
  | { type: 'ERROR'; message: string }
  | { type: 'ADD'; task: Task }
  | { type: 'UPDATE'; task: Task }
  | { type: 'REMOVE'; id: string }

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'LOADING':
      return { ...state, isLoading: true, error: null }
    case 'SUCCESS':
      return { tasks: action.tasks, isLoading: false, error: null }
    case 'ERROR':
      return { ...state, isLoading: false, error: action.message }
    case 'ADD':
      return { ...state, tasks: [action.task, ...state.tasks] }
    case 'UPDATE':
      return { ...state, tasks: state.tasks.map(t => t.id === action.task.id ? action.task : t) }
    case 'REMOVE':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.id) }
  }
}

type TaskContextValue = {
  tasks: Task[]
  isLoading: boolean
  error: string | null
  createTask: (payload: CreateTaskPayload) => Promise<Task>
  updateTask: (id: string, payload: UpdateTaskPayload) => Promise<Task>
  deleteTask: (id: string) => Promise<void>
  refresh: () => void
}

const TaskContext = createContext<TaskContextValue | null>(null)

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, {
    tasks: [],
    isLoading: true,
    error: null,
  })

  const fetchTasks = useCallback(async () => {
    dispatch({ type: 'LOADING' })
    try {
      const tasks = await tasksService.getAllTasks() as Task[]
      dispatch({ type: 'SUCCESS', tasks })
    } catch (err) {
      dispatch({ type: 'ERROR', message: err instanceof Error ? err.message : 'Failed to load tasks' })
    }
  }, [])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  const createTask = useCallback(async (payload: CreateTaskPayload) => {
    const task = await tasksService.createTask(payload) as Task
    dispatch({ type: 'ADD', task })
    return task
  }, [])

  const updateTask = useCallback(async (id: string, payload: UpdateTaskPayload) => {
    const task = await tasksService.updateTask(id, payload) as Task
    dispatch({ type: 'UPDATE', task })
    return task
  }, [])

  const deleteTask = useCallback(async (id: string) => {
    await tasksService.deleteTask(id)
    dispatch({ type: 'REMOVE', id })
  }, [])

  const value = useMemo<TaskContextValue>(() => ({
    ...state,
    createTask,
    updateTask,
    deleteTask,
    refresh: fetchTasks,
  }), [state, createTask, updateTask, deleteTask, fetchTasks])

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  )
}

export const useTasks = (): TaskContextValue => {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTasks must be used within a TaskProvider')
  return ctx
}
