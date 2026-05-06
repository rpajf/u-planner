import { TaskService } from '@core/services/task.service'
import { UserService } from '@core/services/user.service'
import { PostgresTaskRepository } from '@adapters/db/postgres/task.repository'
import { PostgresUserRepository } from '@adapters/db/postgres/user.repository'
import { createExpressServer } from '@adapters/http/express/server'
import sql from './db'

const taskRepository = new PostgresTaskRepository(sql)
const userRepository = new PostgresUserRepository(sql)

const taskService = new TaskService(taskRepository)
const userService = new UserService(userRepository)

const app = createExpressServer(taskService, userService)

const PORT = process.env.PORT ?? 3001
app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`))

// async function closeServer(signal: NodeJS.Signals) {
//   const action = signal === 'SIGTERM' ? 'Refreshing' : 'Stopping'

//   console.log(`${action} backend server...`)

//   server.close(async (error) => {
//     await sql.end()

//     if (error) {
//       console.error(error)
//       process.exit(1)
//     }

//     process.exit(0)
//   })
// }

// process.once('SIGINT', (signal) => {
//   void closeServer(signal)
// })

// process.once('SIGTERM', (signal) => {
//   void closeServer(signal)
// })
