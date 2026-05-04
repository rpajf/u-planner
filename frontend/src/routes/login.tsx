import { createRoute } from '@tanstack/react-router'
import { AuthForm } from '@/components/auth/AuthForm'
import { RootRoute } from './__root'

const LoginPage = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 [background:radial-gradient(circle_at_15%_20%,var(--accent)_0%,transparent_30%),radial-gradient(circle_at_85%_80%,var(--secondary)_0%,transparent_35%)]"
      />
      <div className="relative z-10 w-full max-w-md">
        <AuthForm />
      </div>
    </div>
  )
}

export const loginRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: '/login',
  component: LoginPage,
})

