import { useDroppable } from '@dnd-kit/core'
import type { ReactNode } from 'react'

interface DroppableZoneProps {
  id: string
  children: (isOver: boolean) => ReactNode
  data?: Record<string, unknown>
}

export const DroppableZone = ({ id, children, data }: DroppableZoneProps) => {
  const { setNodeRef, isOver } = useDroppable({ id, data })

  return (
    <div ref={setNodeRef} className="h-full">
      {children(isOver)}
    </div>
  )
}
