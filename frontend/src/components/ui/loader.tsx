import { IconLoader2 } from '@tabler/icons-react'
import { cn } from '@/lib/utils'

interface LoaderProps {
  size?: number
  className?: string
}

export const Loader = ({ size = 16, className }: LoaderProps) => (
  <IconLoader2 size={size} stroke={1.75} className={cn('animate-spin', className)} />
)
