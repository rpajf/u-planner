import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { IconLoader2, IconCalendarWeek, IconBooks, IconBell } from '@tabler/icons-react'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

const signupSchema = loginSchema.extend({
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

type LoginValues = z.infer<typeof loginSchema>
type SignupValues = z.infer<typeof signupSchema>

function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginValues) => {
    setIsLoading(true)
    // TODO: connect to auth API
    console.log('login', data)
    setIsLoading(false)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="login-email">Email</Label>
        <Input
          id="login-email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          aria-invalid={!!errors.email}
          {...register('email')}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="login-password">Password</Label>
        <Input
          id="login-password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          {...register('password')}
        />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={isLoading} size="lg">
        {isLoading && <IconLoader2 className="animate-spin" />}
        Sign in
      </Button>
    </form>
  )
}

function SignupForm() {
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = async (data: SignupValues) => {
    setIsLoading(true)
    // TODO: connect to auth API
    console.log('signup', data)
    setIsLoading(false)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="signup-email">Email</Label>
        <Input
          id="signup-email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          aria-invalid={!!errors.email}
          {...register('email')}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="signup-password">Password</Label>
        <Input
          id="signup-password"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          aria-invalid={!!errors.password}
          {...register('password')}
        />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="signup-confirm">Confirm password</Label>
        <Input
          id="signup-confirm"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          aria-invalid={!!errors.confirmPassword}
          {...register('confirmPassword')}
        />
        {errors.confirmPassword && (
          <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={isLoading} size="lg">
        {isLoading && <IconLoader2 className="animate-spin" />}
        Create account
      </Button>
    </form>
  )
}

export function AuthForm() {
  return (
    <Card className="w-full max-w-md border-border/80 shadow-lg shadow-foreground/5">
      <CardHeader className="pb-2">
        <CardTitle className="text-2xl font-semibold tracking-tight">u-planner</CardTitle>
        <CardDescription>
          Weekly planning, connected notes, and reminders in one workspace.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="mb-5 grid grid-cols-1 gap-2 text-xs text-[var(--muted-foreground)] sm:grid-cols-3">
          <div className="flex min-h-9 items-center justify-center gap-1.5 rounded-md border border-[var(--border)] px-2 py-1.5 text-center">
            <IconCalendarWeek size={14} stroke={1.8} />
            Weekly plans
          </div>
          <div className="flex min-h-9 items-center justify-center gap-1.5 rounded-md border border-[var(--border)] px-2 py-1.5 text-center">
            <IconBooks size={14} stroke={1.8} />
            Linked notes
          </div>
          <div className="flex min-h-9 items-center justify-center gap-1.5 rounded-md border border-[var(--border)] px-2 py-1.5 text-center">
            <IconBell size={14} stroke={1.8} />
            Smart reminders
          </div>
        </div>

        <Tabs defaultValue="login">
          <TabsList className="w-full mb-6">
            <TabsTrigger value="login" className="flex-1">Sign in</TabsTrigger>
            <TabsTrigger value="signup" className="flex-1">Sign up</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <LoginForm />
          </TabsContent>

          <TabsContent value="signup">
            <SignupForm />
          </TabsContent>
        </Tabs>
      </CardContent>

      <CardFooter className="justify-center pt-0">
        <p className="text-xs text-muted-foreground">
          By continuing, you agree to the terms and privacy policy.
        </p>
      </CardFooter>
    </Card>
  )
}
