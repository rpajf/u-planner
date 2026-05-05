import { cn } from '@/lib/utils'
import {
  IconSearch,
  IconBell,
  IconMoon,
  IconSun,
  IconCommand,
} from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useRouterState } from '@tanstack/react-router'

interface HeaderProps {
  className?: string
}

export function Header({ className }: HeaderProps) {
  const routerState = useRouterState()
  const pathname = routerState.location.pathname
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  )

  function toggleDark() {
    document.documentElement.classList.toggle('dark')
    setIsDark((prev) => !prev)
  }

  const pageMeta = getPageMeta(pathname)

  return (
    <header
      className={cn(
        // Floating effect: no border, backdrop blur, subtle shadow
        'sticky top-0 z-20 flex h-14 items-center gap-3 px-6',
        'bg-[var(--background)]/80 backdrop-blur-md',
        // Layered shadow that gives a lifted, floating feel
        '[box-shadow:0_1px_0_0_var(--border),0_4px_12px_-2px_oklch(0_0_0/0.06)]',
        'dark:[box-shadow:0_1px_0_0_var(--border),0_4px_16px_-2px_oklch(0_0_0/0.3)]',
        className
      )}
      role="banner"
    >
      {/* Page title / breadcrumb slot — currently static */}
      <div className="flex-1">
        <p className="text-sm font-medium text-[var(--foreground)] leading-none">
          {pageMeta.title}
        </p>
        <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
          {pageMeta.subtitle}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="sm"
          className="hidden h-8 items-center gap-1.5 text-xs text-[var(--muted-foreground)] md:inline-flex"
          aria-label="Open command palette"
        >
          <IconCommand size={14} stroke={1.8} />
          <span>Search</span>
          <span className="rounded border border-[var(--border)] px-1 py-0 text-[10px] text-[var(--muted-foreground)]">
            K
          </span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          aria-label="Search"
        >
          <IconSearch size={17} stroke={1.75} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="relative h-8 w-8 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          aria-label="Notifications"
        >
          <IconBell size={17} stroke={1.75} />
          {/* Unread dot */}
          <span
            className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[var(--destructive)]"
            aria-hidden="true"
          />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={toggleDark}
        >
          {isDark ? (
            <IconSun size={17} stroke={1.75} />
          ) : (
            <IconMoon size={17} stroke={1.75} />
          )}
        </Button>
      </div>
    </header>
  )
}

const DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function getPageMeta(pathname: string) {
  const dateLabel = DATE_FORMATTER.format(new Date())

  if (pathname.startsWith('/knowledge')) {
    return { title: 'Knowledge Store', subtitle: `${dateLabel} · Keep and link ideas` }
  }

  if (pathname.startsWith('/calendar')) {
    return { title: 'Calendar', subtitle: `${dateLabel} · Schedule and deadlines` }
  }

  if (pathname.startsWith('/tasks/new')) {
    return { title: 'New Task', subtitle: `${dateLabel} · Capture the next action` }
  }

  if (pathname.startsWith('/notebook')) {
    return { title: 'UNotebook', subtitle: `${dateLabel} · Notes connected to plans` }
  }

  if (pathname.startsWith('/planning')) {
    return { title: 'Weekly Planning', subtitle: `${dateLabel} · Shape the week` }
  }

  if (pathname.startsWith('/reminders')) {
    return { title: 'Reminders', subtitle: `${dateLabel} · What needs attention` }
  }

  return { title: 'Dashboard', subtitle: `${dateLabel} · Planner overview` }
}
