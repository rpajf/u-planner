import { createRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { dashboardRoute } from '../_dashboard'
import { useTasks } from '@/hooks/useTasks'
import { type Task, type TaskStatus } from '@/api/tasks'
import { TASK_COLUMNS, getTaskColumnStatus, resolveDropStatus } from '@/utils/tasks'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Loader } from '@/components/ui'
import { NewTaskDialog } from '@/components/TaskForm'
import { TaskCard } from '@/components/tasks/TaskCard'
import { DraggableItem, DroppableZone } from '@/components/dnd'
import { cn } from '@/lib/utils'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  pointerWithin,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import {
  IconCircleCheck,
  IconClock,
  IconSearch,
  IconPlus,
  IconTargetArrow,
  IconX,
} from '@tabler/icons-react'
import { toast } from 'sonner'
import {
  type TaskStatusFilter,
  useTaskFilters,
} from '@/hooks/useTasksFilters'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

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

const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
})

const getTaskMonthValue = (value?: string | null) => {
  if (!value) return null

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')

  return `${year}-${month}`
}

const formatMonthLabel = (value: string) => {
  const [year, month] = value.split('-').map(Number)

  return monthFormatter.format(new Date(year, month - 1, 1))
}


const TaskColumn = ({ status, tasks }: { status: TaskStatus; tasks: Task[] }) => {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <DroppableZone id={status}>
      {(isOver) => (
        <section className={cn(
          'rounded-lg border border-t-2 bg-[var(--card)] transition-colors',
          config.columnClassName,
          isOver ? 'border-[var(--ring)]' : 'border-[var(--border)]',
        )}>
          <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-2.5">
            <div className="flex items-center gap-2">
              <Icon size={16} stroke={1.75} className={config.className} />
              <h2 className="text-sm font-medium text-[var(--foreground)]">{config.label}</h2>
            </div>
            <Badge variant="secondary" className="text-xs">
              {tasks.length}
            </Badge>
          </div>

          <div className="min-h-20 space-y-3 p-3">
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <DraggableItem key={task.id} id={task.id} droppable>
                  {(isDragging) => (
                    <div className={cn('rounded-lg', isDragging && 'opacity-40')}>
                      <TaskCard task={task} />
                    </div>
                  )}
                </DraggableItem>
              ))
            ) : (
              <p className={cn(
                'rounded-md border border-dashed px-3 py-6 text-center text-xs transition-colors',
                isOver
                  ? 'border-[var(--ring)] text-[var(--foreground)]'
                  : 'border-[var(--border)] text-[var(--muted-foreground)]'
              )}>
                {isOver ? 'Drop here' : 'No tasks here.'}
              </p>
            )}
          </div>
        </section>
      )}
    </DroppableZone>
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
  const { tasks, isLoading, error, updateTask } = useTasks()
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null)
  const monthOptions = useMemo(() => {
    const months = new Set<string>()

    for (const task of tasks) {
      const month = getTaskMonthValue(task.dueDate)
      if (month) months.add(month)
    }

    return Array.from(months)
      .sort()
      .map((value) => ({
        value,
        label: formatMonthLabel(value),
      }))
  }, [tasks])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  )

  const activeTask = activeTaskId ? tasks.find(t => t.id === activeTaskId) ?? null : null

  const handleDragStart = (event: DragStartEvent) => {
    setActiveTaskId(event.active.id as string)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveTaskId(null)
    if (!over) return

    const taskId = active.id as string
    const newStatus = resolveDropStatus(over.id as string, tasks)
    if (!newStatus) return

    const task = tasks.find(t => t.id === taskId)
    if (!task || getTaskColumnStatus(task) === newStatus) return
    updateTask(taskId, { status: newStatus })
    toast.success(`"${task.title}" moved to ${statusConfig[newStatus].label}`)
  }

  const {
    state,
    filteredTasks,
    hasActiveFilters,
    handleSetSearch,
    handleSetStatus,
    handleSetMonth,
    resetFilters,
  } = useTaskFilters(tasks, getTaskColumnStatus)
  const openTasks = filteredTasks.filter((task) => task.status !== 'done')
  const pendingTasks = filteredTasks.filter((task) => getTaskColumnStatus(task) === 'pending')
  const completedTasks = filteredTasks.filter((task) => task.status === 'done')
  const completionPercent = filteredTasks.length > 0
    ? Math.round((completedTasks.length / filteredTasks.length) * 100)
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

      <div className="flex flex-col gap-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <IconSearch
            size={15}
            stroke={1.75}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
          />
          <Input
            value={state.search}
            onChange={(event) => handleSetSearch(event.target.value)}
            placeholder="Search tasks"
            className="pl-8"
            aria-label="Search tasks"
          />
        </div>

        <div className="flex gap-2">
          <Select
            value={state.status}
            onValueChange={(value) => handleSetStatus(value as TaskStatusFilter)}
          >
            <SelectTrigger className="w-full sm:w-40" aria-label="Filter by status">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Status</SelectItem>
              {TASK_COLUMNS.map((status) => (
                <SelectItem key={status} value={status}>
                  {statusConfig[status].label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={state.month || 'all'}
            onValueChange={(value) => handleSetMonth(value === 'all' ? '' : value)}
          >
            <SelectTrigger className="w-full sm:w-44" aria-label="Filter by due month">
              <SelectValue placeholder="Due month" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All months</SelectItem>
              {monthOptions.map((month) => (
                <SelectItem key={month.value} value={month.value}>
                  {month.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={resetFilters}
              aria-label="Clear filters"
            >
              <IconX size={14} stroke={1.75} />
            </Button>
          )}
        </div>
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

      {!isLoading && !error && tasks.length > 0 && filteredTasks.length === 0 && (
        <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-10 text-center">
          <p className="text-sm font-medium text-[var(--foreground)]">No matching tasks.</p>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">Adjust the filters to bring more tasks back into view.</p>
        </div>
      )}

      {!isLoading && !error && filteredTasks.length > 0 && (
        <DndContext sensors={sensors} collisionDetection={pointerWithin} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {TASK_COLUMNS.map((status) => (
              <TaskColumn
                key={status}
                status={status}
                tasks={filteredTasks.filter((task) => getTaskColumnStatus(task) === status)}
              />
            ))}
          </div>

          <DragOverlay>
            {activeTask && (
              <div className="rotate-1 opacity-90 shadow-lg">
                <TaskCard task={activeTask} />
              </div>
            )}
          </DragOverlay>
        </DndContext>
      )}
    </div>
  )
}

export const TasksRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: '/tasks',
  component: TasksPage,
})
