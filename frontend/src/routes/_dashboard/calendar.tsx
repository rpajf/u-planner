import { createRoute } from '@tanstack/react-router'
import { Calendar } from '@/components/Calendar'
import {CalendarPag} from '@/pages'
import { } from 'date-fns'
import { PageHeader } from '@/components/layout/PageHeader'
import { dashboardRoute } from '../_dashboard'
import { useTasks } from '@/hooks/useTasks'


export const CalendarPage = () => {
    const { tasks } = useTasks()
    console.log('tasks', tasks);
  return (
    <section className="w-full max-w-6xl space-y-4">
      <PageHeader
        title="Calendar"
        description="Your tasks and deadlines at a glance."
        actions={
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Planned work
            <span className="ml-2 h-2 w-2 rounded-full bg-destructive" />
            Due soon
          </div>
        }
      />
      <Calendar events={CALENDAR_EVENTS} />
    </section>
  )
}

const today = new Date()
const CALENDAR_EVENTS = [
  {
    id: '1',
    title: 'Weekly planning',
    start: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0),
    end: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 0),
  },
  {
    id: '2',
    title: 'Knowledge review',
    start: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2, 14, 0),
    end: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2, 15, 0),
  },
]


export const CalendarRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: '/calendar',
  component: CalendarPage,
})
