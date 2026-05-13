import { createRoute, Outlet, redirect } from '@tanstack/react-router'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { TaskProvider } from '@/providers'
import { RootRoute } from './__root'

export const dashboardRoute = createRoute({
  getParentRoute: () => RootRoute,
  id: '_dashboard',
  beforeLoad: () => {
    const isAuthenticated = true // TODO: wire real auth state
    if (!isAuthenticated) {
      throw redirect({ to: '/login' })
    }
  },
  component: () => (
    <TaskProvider>
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
    </TaskProvider>
  ),
})
