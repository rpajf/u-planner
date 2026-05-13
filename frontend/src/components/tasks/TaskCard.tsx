import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { type Task, type TaskPriority, type TaskStatus } from '@/api/tasks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  IconAlertTriangle,
  IconCalendarDue,
  IconCalendarPlus,
  IconChevronDown,
  IconCircleCheck,
  IconClock,
  IconListCheck,
  IconPencil,
  IconSparkles,
  IconTargetArrow,
} from '@tabler/icons-react'

const priorityConfig: Record<TaskPriority, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  high: { label: 'High', variant: 'destructive' },
  medium: { label: 'Medium', variant: 'default' },
  low: { label: 'Low', variant: 'secondary' },
}

const statusConfig: Record<TaskStatus, { label: string; icon: React.ElementType; className: string }> = {
  new: { label: 'New', icon: IconClock, className: 'text-[var(--muted-foreground)]' },
  pending: { label: 'Started', icon: IconTargetArrow, className: 'text-amber-600' },
  done: { label: 'Completed', icon: IconCircleCheck, className: 'text-emerald-600' },
}

type TaskColorState = 'done' | 'overdue' | 'in-progress' | 'new'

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

export const TaskCard = ({ task }: { task: Task }) => {
  const navigate = useNavigate()
  const [isChecklistOpen, setIsChecklistOpen] = useState(false)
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

        <div className="space-y-2">
          <button
            type="button"
            className={cn(
              'flex w-full items-center justify-between rounded-md text-xs text-[var(--muted-foreground)] transition-colors',
              progress.total > 0 && 'hover:text-[var(--foreground)]'
            )}
            onClick={() => progress.total > 0 && setIsChecklistOpen((current) => !current)}
            disabled={progress.total === 0}
            aria-expanded={progress.total > 0 ? isChecklistOpen : undefined}
          >
            <span className="flex items-center gap-1.5">
              <IconListCheck size={13} stroke={1.75} />
              Checklist
              {progress.total > 0 && (
                <IconChevronDown
                  size={13}
                  stroke={1.75}
                  className={cn('transition-transform', isChecklistOpen && 'rotate-180')}
                />
              )}
            </span>
            <span>
              {progress.total > 0 ? `${progress.completed}/${progress.total}` : 'None'}
            </span>
          </button>
          <div className="h-1.5 overflow-hidden rounded-full bg-[var(--muted)]">
            <div
              className={cn(
                'h-full rounded-full transition-all',
                progress.percent === 100 ? 'bg-emerald-500' : 'bg-[var(--primary)]'
              )}
              style={{ width: `${progress.percent}%` }}
            />
          </div>
          {isChecklistOpen && progress.total > 0 && (
            <div className="space-y-1.5 rounded-md border border-[var(--border)] bg-[var(--muted)]/30 p-2">
              {task.checklist.map((item, index) => (
                <div
                  key={`${item.text}-${index}`}
                  className="flex items-start gap-2 text-xs text-[var(--foreground)]"
                >
                  <span
                    className={cn(
                      'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border',
                      item.checked
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-[var(--border)] bg-[var(--background)]'
                    )}
                    aria-hidden="true"
                  >
                    {item.checked && (
                      <IconCircleCheck size={11} stroke={2} />
                    )}
                  </span>
                  <span className={cn(item.checked && 'text-[var(--muted-foreground)] line-through')}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          )}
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

const hasStarted = (task: Task) => {
  if (!task.startDate) return false
  return new Date(task.startDate) <= new Date()
}

const getTaskColorState = (task: Task): TaskColorState => {
  if (task.status === 'done') return 'done'
  const duePassed = task.dueDate && new Date(task.dueDate) < new Date()
  if (duePassed) return 'overdue'
  if (hasStarted(task)) return 'in-progress'
  return 'new'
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
