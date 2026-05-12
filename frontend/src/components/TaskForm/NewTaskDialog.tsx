import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { TaskForm } from './TaskForm'

interface NewTaskDialogProps {
  userId: string
  trigger: React.ReactNode
}

export const NewTaskDialog = ({ userId, trigger }: NewTaskDialogProps) => {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[90vh] w-[calc(100vw-2rem)] overflow-y-auto sm:!max-w-[920px]">
        <DialogHeader>
          <DialogTitle>Capture task</DialogTitle>
          <DialogDescription>
            Turn a loose intention into a planned, trackable piece of work.
          </DialogDescription>
        </DialogHeader>
        <TaskForm userId={userId} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}
