import { createRoute } from '@tanstack/react-router'
import { dashboardRoute } from '../_dashboard'
import { TaskForm } from '@/components/TaskForm'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const NewTaskPage = () => {
  return (
    <section className="w-full max-w-5xl space-y-4">
      <PageHeader
        title="Capture task"
        description="Turn a loose intention into a planned, trackable piece of work."
      />
      <Card>
        <CardHeader className="border-b">
          <CardTitle className="text-sm">Task workspace</CardTitle>
          <CardDescription>Define the commitment, planning window, and proof of progress.</CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          {/* TODO: replace with userId from auth context */}
          <TaskForm userId="4af818a9-05c2-444f-9855-e7532c94e3fc" />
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
