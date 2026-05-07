import { createRootRoute, Outlet } from '@tanstack/react-router'
import { NotFound } from '@/components/NotFound'
import { Toaster } from '@/components/ui'

export const RootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster />
    </>
  ),
  notFoundComponent: () => <NotFound />,
})
