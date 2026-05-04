import { createRoute } from '@tanstack/react-router'
import { Calendar } from '@/components/Calendar'
import { dashboardRoute } from '../_dashboard'


export const CalendarPage = () => {
  return (
    <section className="mx-auto max-w-5xl space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground leading-tight">
          Calendar
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your tasks and deadlines at a glance.
        </p>
      </div>
      <Calendar />
    </section>
  )
}


export const CalendarRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: '/calendar',
  component: CalendarPage,
})

