import { createFileRoute } from '@tanstack/react-router'
import { AuthForm } from '@/components/auth/AuthForm'

export const Route = createFileRoute('/login')({
  component: LoginPage,
})

function LoginPage() {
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
