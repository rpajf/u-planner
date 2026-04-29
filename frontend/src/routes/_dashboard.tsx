import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { DashboardLayout } from '@/components/layout/DashboardLayout'

export const Route = createFileRoute('/_dashboard')({
  // Guard: redirect to login if not authenticated.
  // Replace this with your real auth check when auth is wired up.
  beforeLoad: () => {
    const isAuthenticated = true // TODO: wire real auth state
    if (!isAuthenticated) {
      throw redirect({ to: '/login' })
    }
  },
  component: DashboardLayoutRoute,
})

function DashboardLayoutRoute() {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  )
}
