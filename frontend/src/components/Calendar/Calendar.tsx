import { Calendar as BigCalendar, dateFnsLocalizer } from 'react-big-calendar'
import { format, parse, startOfWeek, getDay } from 'date-fns'
import { enUS } from 'date-fns/locale'
import 'react-big-calendar/lib/css/react-big-calendar.css'

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 0 }),
  getDay,
  locales: { 'en-US': enUS },
})

export type CalendarEvent = {
  id: string
  title: string
  start: Date
  end: Date
}

type Props = {
  events?: CalendarEvent[]
}

export const Calendar = ({ events = [] }: Props) => {
  return (
    <div style={{ height: 600 }}>
      <BigCalendar
        localizer={localizer}
        events={events}
        defaultView="month"
        views={['month', 'week', 'day']}
      />
    </div>
  )
}
