import express from 'express'
import { taskRouter } from './routes/task.routes'
import type { TaskService } from '../../../core/services/task.service'

export function createExpressServer(taskService: TaskService) {
  const app = express()
  app.use(express.json())

  app.use('/tasks', taskRouter(taskService))

  app.get('/health', (_req, res) => res.json({ status: 'ok', adapter: 'express' }))

  return app
}
