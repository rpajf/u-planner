import { createRoute, useNavigate } from '@tanstack/react-router'
import { dashboardRoute } from '../_dashboard'
import { TaskForm } from '@/components/TaskForm'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Loader } from '@/components/ui'
import { useTasks } from '@/hooks/useTasks'

const EditTaskPage = () => {
  const { id } = EditTaskRoute.useParams()
  const navigate = useNavigate()
  const { tasks, isLoading } = useTasks()
  console.log('tasks', tasks);

  const task = tasks.find((t) => t.id === id)

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
        <Loader />
        Loading task…
      </div>
    )
  }

  if (!task) {
    return <p className="text-sm text-destructive">Task not found.</p>
  }

  return (
    <section className="w-full max-w-3xl space-y-4">
      <PageHeader title="Edit Task" description="Update the details of your task." />
      <Card>
        <CardHeader className="border-b">
          <CardTitle className="text-sm">Task details</CardTitle>
          <CardDescription>Make your changes below.</CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <TaskForm
            userId={task.userId}
            task={task}
            onSuccess={() => navigate({ to: '/tasks' })}
          />
        </CardContent>
      </Card>
    </section>
  )
}

export const EditTaskRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: '/tasks/$id/edit',
  component: EditTaskPage,
})
