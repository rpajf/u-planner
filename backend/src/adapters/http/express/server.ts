import express from 'express'
import { taskRouter } from '@adapters/http/express/routes/task.routes'
import { userRouter } from '@adapters/http/express/routes/user.routes'
import type { TaskService } from '@core/services/task.service'
import type { UserService } from '@core/services/user.service'

export function createExpressServer(taskService: TaskService, userService: UserService) {
  const app = express()
  app.use(express.json())

  app.use('/tasks', taskRouter(taskService))
  app.use('/users', userRouter(userService))
  app.get('/', (req, res) => {
    res.end(`<h1>asd</h1>`)
  })
  app.get('/health', (_req, res) => res.json({ status: 'ok', adapter: 'express' }))

  return app
}
