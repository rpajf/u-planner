import { useDraggable, useDroppable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import type { ReactNode } from 'react'

interface DraggableItemProps {
  id: string
  children: (isDragging: boolean, isOver: boolean) => ReactNode
  data?: Record<string, unknown>
  droppable?: boolean
}

export const DraggableItem = ({ id, children, data, droppable = false }: DraggableItemProps) => {
  const { attributes, listeners, setNodeRef: setDragRef, transform, isDragging } = useDraggable({ id, data })
  const { setNodeRef: setDropRef, isOver } = useDroppable({ id: `over-${id}`, disabled: !droppable, data })

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined

  const setRef = (node: HTMLElement | null) => {
    setDragRef(node)
    if (droppable) setDropRef(node)
  }

  return (
    <div ref={setRef} style={style} {...listeners} {...attributes}>
      {children(isDragging, isOver)}
    </div>
  )
}
