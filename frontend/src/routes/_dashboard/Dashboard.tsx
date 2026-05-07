import { createRoute } from '@tanstack/react-router'
import { dashboardRoute } from '../_dashboard'
import {
  IconCalendarWeek,
  IconBooks,
  IconBell,
  IconCircleCheck,
  IconClock,
  IconFlame,
  IconNotebook,
  IconArrowRight,
} from '@tabler/icons-react'
import {tasksService} from '@/services/tasks'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/layout/PageHeader'
import { cn } from '@/lib/utils'
import { useEffect } from 'react'

const DashboardPage = () => {
  // const {} = tasksService()
  useEffect(() => {
    tasksService.getAllTasks()
  },[])
  return (
    <div className="w-full max-w-6xl space-y-6">
      <section aria-labelledby="welcome-heading">
        <PageHeader
          id="welcome-heading"
          title="Good morning, Raphael."
          description="Here is your planner pulse and knowledge momentum."
        />
      </section>

      <section aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="sr-only">Summary</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SUMMARY_CARDS.map((card) => (
            <SummaryCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      <section aria-labelledby="focus-heading" className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <h2 id="focus-heading" className="sr-only">Focus board</h2>
        <Card className="lg:col-span-2">
          <CardHeader className="border-b">
            <CardTitle className="text-sm">Today Focus</CardTitle>
            <CardDescription>High-value tasks and reminders for the next 8 hours.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 pt-4">
            {QUICK_ITEMS.slice(0, 3).map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-center gap-3 rounded-lg border border-[var(--border)] p-3">
                  <div
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-md',
                      item.done
                        ? 'bg-[var(--muted)] text-[var(--muted-foreground)]'
                        : 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                    )}
                  >
                    <Icon size={15} stroke={1.75} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={cn('text-sm', item.done ? 'text-[var(--muted-foreground)] line-through' : 'text-[var(--foreground)]')}>
                      {item.label}
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)]">{item.sub}</p>
                  </div>
                  <Badge variant={item.done ? 'secondary' : 'outline'} className="shrink-0 text-xs">
                    {item.done ? 'Done' : 'In progress'}
                  </Badge>
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <CardTitle className="text-sm">Knowledge Queue</CardTitle>
            <CardDescription>Capture while context is fresh.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 pt-4">
            <div className="rounded-lg border border-[var(--border)] p-3">
              <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                <IconNotebook size={15} stroke={1.75} />
                Sprint Architecture
              </div>
              <p className="text-xs text-[var(--muted-foreground)]">
                Convert standup notes into linked weekly plan docs.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border)] p-3">
              <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                <IconBooks size={15} stroke={1.75} />
                API Learnings
              </div>
              <p className="text-xs text-[var(--muted-foreground)]">
                Add postmortem notes and connect with reminder templates.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="recent-heading">
        <h2 id="recent-heading" className="mb-3 text-sm font-medium text-[var(--foreground)]">
          Recent activity
        </h2>
        <Card>
          <CardContent className="divide-y divide-[var(--border)] pb-2 pt-4">
            {QUICK_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <div
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-md',
                      item.done
                        ? 'bg-[var(--muted)] text-[var(--muted-foreground)]'
                        : 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                    )}
                  >
                    <Icon size={14} stroke={1.75} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={cn('text-sm leading-snug', item.done ? 'text-[var(--muted-foreground)] line-through' : 'text-[var(--foreground)]')}>
                      {item.label}
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)]">{item.sub}</p>
                  </div>
                  {item.done && (
                    <Badge variant="secondary" className="shrink-0 text-xs">
                      Done
                    </Badge>
                  )}
                </div>
              )
            })}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}


export const IndexRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: '/',
  component: DashboardPage,
})

interface SummaryCardProps {
  title: string
  description: string
  icon: React.ElementType
  iconColor: string
  iconBg: string
  stat: string
  statLabel: string
  badge?: string
  badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline'
}

const SummaryCard = ({
  title,
  description,
  icon: Icon,
  iconColor,
  iconBg,
  stat,
  statLabel,
  badge,
  badgeVariant = 'secondary',
}: SummaryCardProps) => {
  return (
    <Card className="cursor-pointer transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div
            className={cn(
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
              iconBg
            )}
          >
            <Icon size={18} stroke={1.75} className={iconColor} />
          </div>
          <div className="min-w-0">
            <CardTitle className="text-sm">{title}</CardTitle>
            <CardDescription className="text-xs leading-snug">
              {description}
            </CardDescription>
          </div>
        </div>
        {badge && (
          <CardAction>
            <Badge variant={badgeVariant} className="text-xs">
              {badge}
            </Badge>
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-2xl font-semibold text-[var(--foreground)] leading-none">
              {stat}
            </p>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
              {statLabel}
            </p>
          </div>
          <IconArrowRight size={16} stroke={1.75} className="mb-1 text-[var(--muted-foreground)]" />
        </div>
      </CardContent>
    </Card>
  )
}

const SUMMARY_CARDS: SummaryCardProps[] = [
  {
    title: 'This Week',
    description: 'Weekly planning overview',
    icon: IconCalendarWeek,
    iconColor: 'text-[var(--primary)]',
    iconBg: 'bg-[var(--accent)]',
    stat: '8',
    statLabel: 'tasks scheduled',
    badge: '3 due today',
    badgeVariant: 'default',
  },
  {
    title: 'Knowledge Store',
    description: 'Notes & linked documents',
    icon: IconBooks,
    iconColor: 'text-[var(--primary)]',
    iconBg: 'bg-[var(--accent)]',
    stat: '24',
    statLabel: 'notes total',
    badge: '2 recent',
    badgeVariant: 'secondary',
  },
  {
    title: 'Reminders',
    description: 'Upcoming alerts & nudges',
    icon: IconBell,
    iconColor: 'text-[var(--destructive)]',
    iconBg: 'bg-[var(--destructive)]/10',
    stat: '5',
    statLabel: 'due this week',
    badge: '1 overdue',
    badgeVariant: 'destructive',
  },
]

interface QuickItem {
  label: string
  sub: string
  icon: React.ElementType
  done?: boolean
}

const QUICK_ITEMS: QuickItem[] = [
  {
    label: 'Review weekly goals',
    sub: 'Weekly Planning · Today',
    icon: IconFlame,
    done: false,
  },
  {
    label: 'Write design system notes',
    sub: 'Knowledge Store · Yesterday',
    icon: IconBooks,
    done: true,
  },
  {
    label: 'Team standup prep',
    sub: 'Reminders · Tomorrow 9:00 AM',
    icon: IconClock,
    done: false,
  },
  {
    label: 'Finish sprint retrospective',
    sub: 'Weekly Planning · Wed 28 Apr',
    icon: IconCircleCheck,
    done: true,
  },
]
