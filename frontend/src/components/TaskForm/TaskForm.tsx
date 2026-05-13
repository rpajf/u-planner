import { useState } from "react"
import { useFieldArray, useForm, type Control } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  IconCalendarTime,
  IconDeviceFloppy,
  IconFlag,
  IconListCheck,
  IconNotes,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react"
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
  Input,
  Button,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Loader,
} from "@/components/ui"
import { useTasks } from "@/providers/TaskProvider"
import { type Task } from "@/api/tasks"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import { FormSection } from "./FormSection"

const checklistItemSchema = z.object({
  text: z.string().min(1, "Item text is required"),
  checked: z.boolean(),
})

const taskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().nullable().optional(),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["new", "pending", "done"]),
  startDate: z.string().nullable().optional().refine(
    (val) => !val || val >= new Date().toLocaleDateString("en-CA"),
    { message: "Start date cannot be in the past" }
  ),
  dueDate: z.string().nullable().optional().refine(
    (val) => !val || val >= new Date().toLocaleDateString("en-CA"),
    { message: "Due date cannot be in the past" }
  ),
  estimatedDate: z.string().nullable().optional().refine(
    (val) => !val || val >= new Date().toLocaleDateString("en-CA"),
    { message: "Estimated date cannot be in the past" }
  ),
  checklist: z.array(checklistItemSchema),
})

type TaskFormValues = z.infer<typeof taskSchema>

const toDateInputValue = (val: string | null | undefined): string => {
  if (!val) return ""
  return val.slice(0, 10)
}

interface TaskFormProps {
  userId: string
  task?: Task
  onSuccess?: () => void
}

export const TaskForm = ({ userId, task, onSuccess }: TaskFormProps) => {
  const isEditing = !!task

  const { createTask, updateTask } = useTasks()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task?.title ?? "",
      description: task?.description ?? null,
      priority: task?.priority ?? "medium",
      status: task?.status ?? "new",
      startDate: toDateInputValue(task?.startDate) || null,
      dueDate: toDateInputValue(task?.dueDate) || null,
      estimatedDate: toDateInputValue(task?.estimatedDate) || null,
      checklist: task?.checklist ?? [],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "checklist",
  })

  const checklist = form.watch("checklist")
  const completedItems = checklist.filter((item) => item.checked).length
  const progress = checklist.length > 0
    ? Math.round((completedItems / checklist.length) * 100)
    : 0

  const onSubmit = async (data: TaskFormValues) => {
    setIsLoading(true)
    setError(null)
    try {
      if (isEditing) {
        await updateTask(task.id, data)
        toast.success("Task updated")
      } else {
        await createTask({ ...data, userId })
        toast.success("New task created")
        form.reset()
      }
      onSuccess?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--muted)]/35 p-4">
          <p className="text-xs font-medium uppercase text-[var(--muted-foreground)]">
            Task brief
          </p>
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem className="mt-3">
                <FormControl>
                  <Input
                    placeholder="What needs to move forward?"
                    {...field}
                    className="h-11 border-0 bg-[var(--background)] text-base font-medium shadow-none"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormSection
          icon={<IconNotes size={16} stroke={1.75} />}
          title="Context"
          description="Keep enough detail here so future-you remembers why this task mattered."
        >
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <textarea
                    placeholder="Add notes, decisions, links, or acceptance criteria..."
                    {...field}
                    value={field.value ?? ""}
                    className="min-h-24 w-full resize-none rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </FormSection>

        <div className="grid gap-4 xl:grid-cols-[0.9fr_1.4fr]">
          <FormSection
            icon={<IconFlag size={16} stroke={1.75} />}
            title="State"
            description="Separate urgency from actual workflow state."
          >
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <FormField
                control={form.control}
                name="priority"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Priority</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="pending">Started</SelectItem>
                        <SelectItem value="done">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Completed means the task is finished and ready to review later.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </FormSection>

          <FormSection
            icon={<IconCalendarTime size={16} stroke={1.75} />}
            title="Planning window"
            description="Start date is intent, estimated date is planned effort, due date is the hard stop."
          >
            <div className="grid gap-4 sm:grid-cols-3">
              <DateField
                control={form.control}
                name="startDate"
                label="Start"
                description="Begin work"
              />
              <DateField
                control={form.control}
                name="estimatedDate"
                label="Planned"
                description="Focus slot"
              />
              <DateField
                control={form.control}
                name="dueDate"
                label="Due"
                description="Deadline"
              />
            </div>
          </FormSection>
        </div>

        <FormSection
          icon={<IconListCheck size={16} stroke={1.75} />}
          title="Checklist"
          description="Break the task into visible proof of progress."
          action={
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => append({ text: "", checked: false })}
            >
              <IconPlus size={14} stroke={1.75} />
              Add item
            </Button>
          }
        >
          <div className="space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
                <span>{completedItems} of {checklist.length} complete</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--muted)]">
                <div
                  className={cn(
                    "h-full rounded-full transition-all",
                    progress === 100 ? "bg-emerald-500" : "bg-[var(--primary)]"
                  )}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {fields.length === 0 && (
              <button
                type="button"
                onClick={() => append({ text: "", checked: false })}
                className="w-full rounded-lg border border-dashed border-[var(--border)] px-3 py-5 text-sm text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)]/50"
              >
                Add the first checkpoint
              </button>
            )}

            <div className="space-y-2">
              {fields.map((field, index) => (
                <div key={field.id} className="flex items-start gap-2">
                  <FormField
                    control={form.control}
                    name={`checklist.${index}.checked`}
                    render={({ field: checkField }) => (
                      <FormControl>
                        <input
                          type="checkbox"
                          checked={checkField.value}
                          onChange={checkField.onChange}
                          className="mt-2 h-4 w-4 cursor-pointer rounded border-border accent-primary"
                        />
                      </FormControl>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`checklist.${index}.text`}
                    render={({ field: textField }) => (
                      <FormItem className="flex-1 space-y-0">
                        <FormControl>
                          <Input
                            placeholder="Checkpoint"
                            {...textField}
                            className={cn(
                              form.watch(`checklist.${index}.checked`) && "text-muted-foreground line-through"
                            )}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => remove(index)}
                    className="shrink-0 text-muted-foreground hover:text-destructive"
                    aria-label="Remove checklist item"
                  >
                    <IconTrash size={14} stroke={1.75} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </FormSection>

        {error && (
          <p className="rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}

        <div className="flex justify-end">
          <Button type="submit" disabled={isLoading}>
            {isLoading
              ? <Loader />
              : <IconDeviceFloppy size={16} stroke={1.75} />
            }
            {isEditing ? "Save changes" : "Save task"}
          </Button>
        </div>
      </form>
    </Form>
  )
}

const DateField = ({
  control,
  name,
  label,
  description,
}: {
  control: TaskFormControl
  name: "startDate" | "estimatedDate" | "dueDate"
  label: string
  description: string
}) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem>
        <FormLabel>{label}</FormLabel>
        <FormControl>
          <Input type="date" {...field} value={field.value ?? ""} />
        </FormControl>
        <FormDescription>{description}</FormDescription>
        <FormMessage />
      </FormItem>
    )}
  />
)

type TaskFormControl = Control<TaskFormValues>
