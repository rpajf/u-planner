import express, { type ErrorRequestHandler } from 'express'
import cors from 'cors'
import { taskRouter } from '@adapters/http/express/routes/task.routes'
import { userRouter } from '@adapters/http/express/routes/user.routes'
import type { TaskService } from '@core/services/task.service'
import type { UserService } from '@core/services/user.service'

export function createExpressServer(taskService: TaskService, userService: UserService) {
  const app = express()

  app.use(cors({
    origin: getAllowedOrigins(),
    credentials: true,
  }))

  app.use(express.json())

  app.use('/tasks', taskRouter(taskService))
  app.use('/users', userRouter(userService))
  app.get('/', (req, res) => {
    res.end(`<h1>asd</h1>`)
  })
  app.get('/health', (_req, res) => res.json({ status: 'ok', adapter: 'express' }))
  app.use(errorHandler)

  return app
}

function getAllowedOrigins() {
  const envOrigins = process.env.CORS_ORIGIN ?? process.env.FRONTEND_URL

  if (envOrigins) {
    return envOrigins.split(',').map((origin) => origin.trim())
  }

  return ['http://localhost:5173', 'http://127.0.0.1:5173']
}

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const message = error instanceof Error ? error.message : 'Internal server error'
  const status = getErrorStatus(message)

  res.status(status).json({ error: message })
}

function getErrorStatus(message: string) {
  if (
    message === 'Title cannot be empty' ||
    message === 'A valid user is required to create a task'
  ) {
    return 400
  }

  return 500
}
