import { createRoute } from '@tanstack/react-router'
import { dashboardRoute } from '../_dashboard'
import { TaskForm } from '@/components/TaskForm'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const NewTaskPage = () => {
  return (
    <section className="w-full max-w-3xl space-y-4">
      <PageHeader
        title="New Task"
        description="Add a new task to your planner."
      />
      <Card>
        <CardHeader className="border-b">
          <CardTitle className="text-sm">Task details</CardTitle>
          <CardDescription>Fill in the fields below to create your task.</CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          {/* TODO: replace with userId from auth context */}
          <TaskForm userId="placeholder-user-id" />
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
