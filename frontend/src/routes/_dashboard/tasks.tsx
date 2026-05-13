import { createRoute } from '@tanstack/react-router'
import { dashboardRoute } from '../_dashboard'
import { useTasks } from '@/hooks/useTasks'
import { type Task, type TaskStatus } from '@/api/tasks'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Loader } from '@/components/ui'
import { NewTaskDialog } from '@/components/TaskForm'
import { TaskCard } from '@/components/tasks/TaskCard'
import { cn } from '@/lib/utils'
import {
  IconCircleCheck,
  IconClock,
  IconPlus,
  IconTargetArrow,
} from '@tabler/icons-react'

const statusConfig: Record<TaskStatus, { label: string; icon: React.ElementType; className: string; columnClassName: string }> = {
  new: {
    label: 'New',
    icon: IconClock,
    className: 'text-[var(--muted-foreground)]',
    columnClassName: 'border-t-[var(--muted-foreground)]/30',
  },
  pending: {
    label: 'Started',
    icon: IconTargetArrow,
    className: 'text-amber-600',
    columnClassName: 'border-t-amber-500',
  },
  done: {
    label: 'Completed',
    icon: IconCircleCheck,
    className: 'text-emerald-600',
    columnClassName: 'border-t-emerald-500',
  },
}

const TASK_COLUMNS: TaskStatus[] = ['new', 'pending', 'done']

const hasStarted = (task: Task) => {
  if (!task.startDate) return false
  return new Date(task.startDate) <= new Date()
}

const getTaskColumnStatus = (task: Task): TaskStatus => {
  if (task.status === 'done') return 'done'
  if (task.status === 'pending' || hasStarted(task)) return 'pending'
  return 'new'
}

const TaskColumn = ({ status, tasks }: { status: TaskStatus; tasks: Task[] }) => {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <section className={cn('rounded-lg border border-[var(--border)] border-t-2 bg-[var(--card)]', config.columnClassName)}>
      <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-2.5">
        <div className="flex items-center gap-2">
          <Icon size={16} stroke={1.75} className={config.className} />
          <h2 className="text-sm font-medium text-[var(--foreground)]">{config.label}</h2>
        </div>
        <Badge variant="secondary" className="text-xs">
          {tasks.length}
        </Badge>
      </div>

      <div className="space-y-3 p-3">
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        ) : (
          <p className="rounded-md border border-dashed border-[var(--border)] px-3 py-6 text-center text-xs text-[var(--muted-foreground)]">
            No tasks here.
          </p>
        )}
      </div>
    </section>
  )
}

const PlannerMetric = ({
  label,
  value,
  helper,
}: {
  label: string
  value: string | number
  helper: string
}) => (
  <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3">
    <p className="text-xs text-[var(--muted-foreground)]">{label}</p>
    <p className="mt-1 text-2xl font-semibold leading-none text-[var(--foreground)]">{value}</p>
    <p className="mt-1 text-xs text-[var(--muted-foreground)]">{helper}</p>
  </div>
)

const TasksPage = () => {
  const { tasks, isLoading, error } = useTasks()

  const openTasks = tasks.filter((task) => task.status !== 'done')
  const pendingTasks = tasks.filter((task) => getTaskColumnStatus(task) === 'pending')
  const completedTasks = tasks.filter((task) => task.status === 'done')
  const completionPercent = tasks.length > 0
    ? Math.round((completedTasks.length / tasks.length) * 100)
    : 0

  return (
    <div className="w-full max-w-6xl space-y-6">
      <PageHeader
        title="Tasks"
        description="Plan the work, track momentum, and keep each task ready to become reusable context."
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

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <PlannerMetric label="Open loops" value={openTasks.length} helper="Tasks still active" />
        <PlannerMetric label="Started" value={pendingTasks.length} helper="Already in progress" />
        <PlannerMetric label="Completion" value={`${completionPercent}%`} helper="Completed this cycle" />
      </div>

      {isLoading && (
        <div className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
          <Loader />
          Loading tasks...
        </div>
      )}

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      {!isLoading && !error && tasks.length === 0 && (
        <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-10 text-center">
          <p className="text-sm font-medium text-[var(--foreground)]">No tasks yet.</p>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">Create the first task and start shaping your week.</p>
        </div>
      )}

      {!isLoading && tasks.length > 0 && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TASK_COLUMNS.map((status) => (
            <TaskColumn
              key={status}
              status={status}
              tasks={tasks.filter((task) => getTaskColumnStatus(task) === status)}
            />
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
