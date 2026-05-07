import { createRouter } from '@tanstack/react-router'
import { RootRoute } from './routes/__root'
import { dashboardRoute } from './routes/_dashboard'


import { IndexRoute } from './routes/_dashboard/index'
import { CalendarRoute } from './routes/_dashboard/calendar'
import { NewTaskRoute } from './routes/_dashboard/tasks.new'
import { TasksRoute } from './routes/_dashboard/tasks'
import { EditTaskRoute } from './routes/_dashboard/tasks.edit'
import { loginRoute } from './routes/login'

const routeTree = RootRoute.addChildren([
  dashboardRoute.addChildren([IndexRoute, CalendarRoute, NewTaskRoute, TasksRoute, EditTaskRoute]),
  loginRoute,
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
