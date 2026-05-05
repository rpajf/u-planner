import { createRoute } from '@tanstack/react-router'
import { AuthForm } from '@/components/auth/AuthForm'
import { RootRoute } from './__root'

const LoginPage = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:48px_48px]"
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
