import { createRoute } from '@tanstack/react-router'
import { dashboardRoute } from '../_dashboard'
import { TaskForm } from '@/components/TaskForm'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const NewTaskPage = () => {
  return (
    <section className="mx-auto max-w-2xl space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground leading-tight">
          New Task
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Add a new task to your planner.
        </p>
      </div>
      <Card>
        <CardHeader className="border-b">
          <CardTitle className="text-sm">Task details</CardTitle>
          <CardDescription>Fill in the fields below to create your task.</CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <TaskForm />
        </CardContent>
      </Card>
    </section>
  )
}

export const NewTaskRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: '/tasks/new',
  component: NewTaskPage,
})
