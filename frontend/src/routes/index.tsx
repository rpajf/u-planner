import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  beforeLoad: () => {
    // TODO: check real auth state — redirect to /login if unauthenticated
    throw redirect({ to: '/dashboard' })
  },
})
