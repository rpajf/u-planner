import { type Task, type TaskStatus } from '@/api/tasks'
import { formatDate } from '@/lib/date'

export const TASK_COLUMNS: TaskStatus[] = ['new', 'pending', 'done']

export const getTaskColumnStatus = (task: Task): TaskStatus => task.status

export const resolveDropStatus = (overId: string, tasks: Task[]): TaskStatus | null => {
  if (TASK_COLUMNS.includes(overId as TaskStatus)) return overId as TaskStatus
  if (!overId.startsWith('over-')) return null
  const overTask = tasks.find(t => t.id === overId.slice(5))
  return overTask ? getTaskColumnStatus(overTask) : null
}

export type TaskColorState = 'done' | 'overdue' | 'in-progress' | 'new'

export const getTaskColorState = (task: Task): TaskColorState => {
  if (task.status === 'done') return 'done'
  const now = new Date()
  const duePassed = task.dueDate && new Date(task.dueDate) < now
  const estimatedPassed = task.estimatedDate && new Date(task.estimatedDate) < now
  if (duePassed && estimatedPassed) return 'overdue'
  if (task.startDate && new Date(task.startDate) < now) return 'in-progress'
  return 'new'
}

export const getChecklistProgress = (task: Task) => {
  const total = task.checklist?.length ?? 0
  const completed = task.checklist?.filter(item => item.checked).length ?? 0
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0
  return { completed, total, percent }
}

export const getTaskInsight = (task: Task): { label: string; className: string } => {
  const colorState = getTaskColorState(task)

  if (colorState === 'overdue') return { label: 'Needs attention', className: 'text-destructive' }
  if (task.status === 'done') return { label: 'Completed', className: 'text-emerald-600' }
  if (task.startDate) return { label: `Starts ${formatDate(task.startDate)}`, className: 'text-amber-600' }
  if (task.estimatedDate) return { label: `Planned ${formatDate(task.estimatedDate)}`, className: 'text-[var(--muted-foreground)]' }

  return { label: 'Unscheduled', className: 'text-[var(--muted-foreground)]' }
}
