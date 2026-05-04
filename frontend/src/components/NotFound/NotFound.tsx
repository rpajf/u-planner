import { Button } from '@/components/ui/button'
import { useRouter } from '@tanstack/react-router'

export const NotFound = () => {
  const router = useRouter()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4">
      <div className="text-center space-y-2">
        <p className="text-8xl font-bold text-[var(--muted-foreground)]/20">404</p>
        <h1 className="text-2xl font-semibold text-[var(--foreground)]">Page not found</h1>
        <p className="text-sm text-[var(--muted-foreground)]">
          The page you're looking for doesn't exist or has been moved.
        </p>
      </div>
      <div className="flex gap-3">
        <Button variant="outline" onClick={() => router.history.back()}>
          Go back
        </Button>
        <Button onClick={() => router.navigate({ to: '/' })}>
          Go to dashboard
        </Button>
      </div>
    </div>
  )
}
