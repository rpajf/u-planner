import type { ReactNode } from "react"

interface FormSectionProps {
  icon: ReactNode
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
}

export const FormSection = ({
  icon,
  title,
  description,
  action,
  children,
}: FormSectionProps) => (
  <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
    <div className="mb-4 flex items-start justify-between gap-3">
      <div className="flex gap-2">
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--accent)] text-[var(--accent-foreground)]">
          {icon}
        </div>
        <div>
          <h2 className="text-sm font-medium text-[var(--foreground)]">
            {title}
          </h2>
          {description && (
            <p className="mt-0.5 text-xs leading-5 text-[var(--muted-foreground)]">
              {description}
            </p>
          )}
        </div>
      </div>
      {action}
    </div>
    {children}
  </section>
)
