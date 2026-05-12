import { createRoute, useNavigate } from '@tanstack/react-router'
import { dashboardRoute } from '../_dashboard'
import { useTasks } from '@/hooks/useTasks'
import { type Task, type TaskPriority, type TaskStatus } from '@/api/tasks'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Loader } from '@/components/ui'
import { NewTaskDialog } from '@/components/TaskForm'
import { cn } from '@/lib/utils'
import {
  IconCalendarDue,
  IconAlertTriangle,
  IconCircleCheck,
  IconClock,
  IconPencil,
  IconPlus,
} from '@tabler/icons-react'

const priorityConfig: Record<TaskPriority, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  high: { label: 'High', variant: 'destructive' },
  medium: { label: 'Medium', variant: 'default' },
  low: { label: 'Low', variant: 'secondary' },
}

const statusConfig: Record<TaskStatus, { label: string; icon: React.ElementType; className: string }> = {
  new: { label: 'New', icon: IconClock, className: 'text-[var(--muted-foreground)]' },
  pending: { label: 'Pending', icon: IconAlertTriangle, className: 'text-amber-500' },
  done: { label: 'Done', icon: IconCircleCheck, className: 'text-emerald-500' },
}

type TaskColorState = 'done' | 'overdue' | 'in-progress' | 'new'

const getTaskColorState = (task: Task): TaskColorState => {
  if (task.status === 'done') return 'done'
  const now = new Date()
  const duePassed = task.dueDate && new Date(task.dueDate) < now
  const estimatedPassed = task.estimatedDate && new Date(task.estimatedDate) < now
  if (duePassed && estimatedPassed) return 'overdue'
  const startedPassed = task.startDate && new Date(task.startDate) < now
  if (startedPassed) return 'in-progress'
  return 'new'
}

const taskColorStateStyles: Record<TaskColorState, string> = {
  done: 'border-l-4 border-l-emerald-500 opacity-60',
  overdue: 'border-l-4 border-l-destructive',
  'in-progress': 'border-l-4 border-l-amber-500',
  new: '',
}

const TaskCard = ({ task }: { task: Task }) => {
  const navigate = useNavigate()
  const priority = priorityConfig[task.priority]
  const status = statusConfig[task.status]
  const StatusIcon = status.icon
  const colorState = getTaskColorState(task)
  return (
    <Card className={cn('flex flex-col gap-0', taskColorStateStyles[colorState])}>
      <CardHeader className="border-b pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className={cn('text-sm leading-snug', colorState === 'done' && 'line-through')}>
            {task.title}
          </CardTitle>
          <div className="flex shrink-0 items-center gap-1.5">
            <Badge variant={priority.variant} className="text-xs">
              {priority.label}
            </Badge>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => navigate({ to: '/tasks/$id/edit', params: { id: task.id } })}
            >
              <IconPencil size={13} stroke={1.75} />
            </Button>
          </div>
        </div>
        {task.description && (
          <CardDescription className="line-clamp-2 text-xs">
            {task.description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex items-center justify-between gap-2 pt-3">
        <div className={cn('flex items-center gap-1.5 text-xs', status.className)}>
          <StatusIcon size={13} stroke={1.75} />
          {status.label}
        </div>
        {task.dueDate && (
          <div className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
            <IconCalendarDue size={13} stroke={1.75} />
            {new Date(task.dueDate).toLocaleDateString()}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

const TasksPage = () => {
  const { tasks, isLoading, error } = useTasks()

  return (
    <div className="w-full max-w-6xl space-y-6">
      <PageHeader
        title="Tasks"
        description="All your tasks in one place."
        actions={
          <NewTaskDialog
            userId="4af818a9-05c2-444f-9855-e7532c94e3fc"
            trigger={
              <Button>
                <IconPlus size={15} stroke={1.75} />
                New task
              </Button>
            }
          />
        }
      />

      {isLoading && (
        <div className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
          <Loader />
          Loading tasks…
        </div>
      )}

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      {!isLoading && !error && tasks.length === 0 && (
        <p className="text-sm text-[var(--muted-foreground)]">No tasks yet. Create your first one.</p>
      )}

      {!isLoading && tasks.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  )
}

export const TasksRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: '/tasks',
  component: TasksPage,
})
