import { createRootRoute, Outlet } from '@tanstack/react-router'
import { NotFound } from '@/components/NotFound'

export const RootRoute = createRootRoute({
  component: () => <Outlet />,
  notFoundComponent: () => <NotFound />,
})
