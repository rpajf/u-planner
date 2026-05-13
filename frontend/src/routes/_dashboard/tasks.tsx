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
  IconAlertTriangle,
  IconCalendarDue,
  IconCalendarPlus,
  IconCircleCheck,
  IconClock,
  IconListCheck,
  IconPencil,
  IconPlus,
  IconSparkles,
  IconTargetArrow,
} from '@tabler/icons-react'

const priorityConfig: Record<TaskPriority, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  high: { label: 'High', variant: 'destructive' },
  medium: { label: 'Medium', variant: 'default' },
  low: { label: 'Low', variant: 'secondary' },
}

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

type TaskColorState = 'done' | 'overdue' | 'in-progress' | 'new'

const getTaskColorState = (task: Task): TaskColorState => {
  if (task.status === 'done') return 'done'
  const now = new Date()
  const duePassed = task.dueDate && new Date(task.dueDate) < now
  const estimatedPassed = task.estimatedDate && new Date(task.estimatedDate) < now
  if (duePassed && estimatedPassed) return 'overdue'
  if (hasStarted(task)) return 'in-progress'
  return 'new'
}

const taskColorStateStyles: Record<TaskColorState, string> = {
  done: 'border-l-4 border-l-emerald-500 opacity-70',
  overdue: 'border-l-4 border-l-destructive',
  'in-progress': 'border-l-4 border-l-amber-500',
  new: 'border-l-4 border-l-transparent',
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
})

const formatDate = (value: string | null | undefined) => {
  if (!value) return null
  return dateFormatter.format(new Date(value))
}

const getChecklistProgress = (task: Task) => {
  const total = task.checklist?.length ?? 0
  const completed = task.checklist?.filter((item) => item.checked).length ?? 0
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0

  return { completed, total, percent }
}

const getTaskInsight = (task: Task) => {
  const colorState = getTaskColorState(task)

  if (colorState === 'overdue') {
    return { label: 'Needs attention', className: 'text-destructive' }
  }

  if (task.status === 'done') {
    return { label: 'Completed', className: 'text-emerald-600' }
  }

  if (task.startDate) {
    return { label: `Starts ${formatDate(task.startDate)}`, className: 'text-amber-600' }
  }

  if (task.estimatedDate) {
    return { label: `Planned ${formatDate(task.estimatedDate)}`, className: 'text-[var(--muted-foreground)]' }
  }

  return { label: 'Unscheduled', className: 'text-[var(--muted-foreground)]' }
}

const TaskCard = ({ task }: { task: Task }) => {
  const navigate = useNavigate()
  const priority = priorityConfig[task.priority]
  const status = statusConfig[task.status]
  const StatusIcon = status.icon
  const colorState = getTaskColorState(task)
  const progress = getChecklistProgress(task)
  const insight = getTaskInsight(task)

  return (
    <Card className={cn('gap-0 rounded-lg transition-shadow hover:shadow-sm', taskColorStateStyles[colorState])}>
      <CardHeader className="gap-3 border-b pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 space-y-2">
            <div className={cn('flex items-center gap-1.5 text-xs font-medium', insight.className)}>
              {colorState === 'overdue' ? (
                <IconAlertTriangle size={13} stroke={1.75} />
              ) : (
                <IconSparkles size={13} stroke={1.75} />
              )}
              <span>{insight.label}</span>
            </div>
            <CardTitle className={cn('text-sm leading-snug', colorState === 'done' && 'line-through')}>
              {task.title}
            </CardTitle>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 shrink-0 text-[var(--muted-foreground)]"
            onClick={() => navigate({ to: '/tasks/$id/edit', params: { id: task.id } })}
            aria-label={`Edit ${task.title}`}
          >
            <IconPencil size={14} stroke={1.75} />
          </Button>
        </div>

        {task.description && (
          <CardDescription className="line-clamp-2 text-xs">
            {task.description}
          </CardDescription>
        )}

        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant={priority.variant} className="text-xs">
            {priority.label}
          </Badge>
          <Badge variant="outline" className={cn('text-xs', status.className)}>
            <StatusIcon size={12} stroke={1.75} />
            {status.label}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-3">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <DateChip icon={IconCalendarPlus} label="Start" value={task.startDate} />
          <DateChip icon={IconCalendarDue} label="Due" value={task.dueDate} />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
            <span className="flex items-center gap-1.5">
              <IconListCheck size={13} stroke={1.75} />
              Checklist
            </span>
            <span>
              {progress.total > 0 ? `${progress.completed}/${progress.total}` : 'None'}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[var(--muted)]">
            <div
              className={cn(
                'h-full rounded-full transition-all',
                progress.percent === 100 ? 'bg-emerald-500' : 'bg-[var(--primary)]'
              )}
              style={{ width: `${progress.percent}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

const DateChip = ({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType
  label: string
  value?: string | null
}) => {
  return (
    <div className="rounded-md border border-[var(--border)] px-2 py-1.5">
      <div className="mb-0.5 flex items-center gap-1 text-[10px] uppercase text-[var(--muted-foreground)]">
        <Icon size={12} stroke={1.75} />
        {label}
      </div>
      <p className="text-xs font-medium text-[var(--foreground)]">
        {formatDate(value) ?? 'Open'}
      </p>
    </div>
  )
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
