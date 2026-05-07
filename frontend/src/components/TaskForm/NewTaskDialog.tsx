import { useState } from 'react'
import {
  Dialog,
  DialogContent,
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
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>New Task</DialogTitle>
        </DialogHeader>
        <TaskForm userId={userId} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}
