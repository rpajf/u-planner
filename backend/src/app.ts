import { TaskService } from './core/services/task.service'
import { createExpressServer } from './adapters/http/express/server'

// DB adapter — swap this line to change the database layer
import { InMemoryTaskRepository } from './adapters/db/in-memory/task.repository'
// import { PostgresTaskRepository } from './adapters/db/postgres/task.repository'
// import sql from './db'

const taskRepository = new InMemoryTaskRepository()
// const taskRepository = new PostgresTaskRepository(sql)

const taskService = new TaskService(taskRepository)

// HTTP adapter — swap this line to change the framework
const app = createExpressServer(taskService)

const PORT = process.env.PORT ?? 3001
app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`))
