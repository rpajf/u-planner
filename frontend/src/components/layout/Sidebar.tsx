import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  IconCalendarWeek,
  IconCalendar,
  IconBooks,
  IconBell,
  IconSettings,
  IconLayoutDashboard,
  IconPlus,
  IconCirclePlus,
  IconCheckbox,
} from '@tabler/icons-react'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import { NewTaskDialog } from '@/components/TaskForm'

interface NavItem {
  label: string
  href: string
  icon: React.ElementType
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/',
    icon: IconLayoutDashboard,
  },
  {
    label: 'Calendar',
    href: '/calendar',
    icon: IconCalendar,
  },
  {
    label: 'Tasks',
    href: '/tasks',
    icon: IconCheckbox,
  },
  // {
  //   label: 'New Task',
  //   href: '/tasks/new',
  //   icon: IconCirclePlus,
  // },
  {
    label: 'Weekly Planning',
    href: '/planning',
    icon: IconCalendarWeek,
  },
  {
    label: 'UNotebook',
    href: '/notebook',
    icon: IconBooks,
  },
  {
    label: 'Reminders',
    href: '/reminders',
    icon: IconBell,
  },
]

interface NavButtonProps {
  label: string
  href: string
  icon: React.ElementType
  isActive: boolean
}

function NavButton({ label, href, icon: Icon, isActive }: NavButtonProps) {
  const navigate = useNavigate()

  function handleClick(e: React.MouseEvent) {
    e.preventDefault()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    navigate({ to: href as any })
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      className={cn(
        'flex h-9 items-center gap-2 rounded-lg px-2 text-sm transition-colors duration-150',
        isActive
          ? 'bg-[var(--sidebar-primary)] text-[var(--sidebar-primary-foreground)]'
          : 'text-[var(--sidebar-foreground)] hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)]'
      )}
      aria-label={label}
      aria-current={isActive ? 'page' : undefined}
    >
      <Icon size={18} stroke={1.75} className="shrink-0" />
      <span className="truncate">{label}</span>
    </a>
  )
}

export function Sidebar() {
  const routerState = useRouterState()
  const currentPath = routerState.location.pathname
  const navigate = useNavigate()

  function handleSettingsClick(e: React.MouseEvent) {
    e.preventDefault()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    navigate({ to: '/settings' as any })
  }

  return (
    <aside className="flex h-full w-56 flex-col border-r border-[var(--sidebar-border)] bg-[var(--sidebar)] p-3">
      {/* Logo mark */}
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault()
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          navigate({ to: '/' as any })
        }}
        className="mb-5 flex h-10 items-center gap-2 rounded-xl bg-[var(--sidebar-primary)] px-3 text-sm font-semibold text-[var(--sidebar-primary-foreground)] transition-opacity hover:opacity-90"
        aria-label="u-planner home"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--sidebar-primary-foreground)]/12 leading-none">
          up
        </span>
        <span>u-planner</span>
      </a>

      <NewTaskDialog
        userId="4af818a9-05c2-444f-9855-e7532c94e3fc"
        trigger={
          <button
            type="button"
            className="mb-4 flex h-9 w-full items-center gap-2 rounded-lg border border-[var(--sidebar-border)] bg-[var(--background)] px-2 text-sm text-[var(--foreground)] transition-colors hover:bg-[var(--sidebar-accent)]"
          >
            <IconPlus size={16} stroke={1.75} />
            <span>Quick capture</span>
          </button>
        }
      />

      <Separator className="mb-4 bg-[var(--sidebar-border)]" />

      {/* Primary nav */}
      <nav className="flex flex-1 flex-col gap-1" aria-label="Main navigation">
        {NAV_ITEMS.map(({ label, href, icon }) => (
          <NavButton
            key={href}
            label={label}
            href={href}
            icon={icon}
            isActive={currentPath === href || currentPath.startsWith(href + '/')}
          />
        ))}
      </nav>

      {/* Bottom section */}
      <div className="space-y-2">
        <a
          href="/settings"
          onClick={handleSettingsClick}
          className={cn(
            'flex h-9 items-center gap-2 rounded-lg px-2 text-sm transition-colors duration-150',
            currentPath.startsWith('/settings')
              ? 'bg-[var(--sidebar-primary)] text-[var(--sidebar-primary-foreground)]'
              : 'text-[var(--sidebar-foreground)] hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)]'
          )}
          aria-label="Settings"
        >
          <IconSettings size={18} stroke={1.75} />
          <span>Settings</span>
        </a>

        <button
          type="button"
          className="flex w-full items-center gap-2 rounded-lg border border-[var(--sidebar-border)] px-2 py-1.5 text-left text-[var(--sidebar-foreground)] transition-colors hover:bg-[var(--sidebar-accent)]"
          aria-label="User profile"
        >
          <Avatar className="h-7 w-7">
            <AvatarImage src="" alt="User avatar" />
            <AvatarFallback className="bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)] text-xs font-medium">
              RP
            </AvatarFallback>
          </Avatar>
          <span className="truncate text-sm">Raphael Portela</span>
        </button>
      </div>
    </aside>
  )
}
