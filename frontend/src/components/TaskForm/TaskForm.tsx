import { useForm, useFieldArray } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { IconDeviceFloppy, IconPlus, IconTrash } from "@tabler/icons-react"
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
import { useRequest } from "@/hooks/useRequest"
import { tasksService } from "@/services/tasks"
import { type Task } from "@/api/tasks"
import { toast } from "sonner"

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
    (val) => !val || val >= new Date().toLocaleDateString('en-CA'),
    { message: "Start date cannot be in the past" }
  ),
  dueDate: z.string().nullable().optional().refine(
    (val) => !val || val >= new Date().toLocaleDateString('en-CA'),
    { message: "Due date cannot be in the past" }
  ),
  estimatedDate: z.string().nullable().optional().refine(
    (val) => !val || val >= new Date().toLocaleDateString('en-CA'),
    { message: "Estimated date cannot be in the past" }
  ),
  checklist: z.array(checklistItemSchema).default([]),
})

type TaskFormValues = z.infer<typeof taskSchema>

const toDateInputValue = (val: string | null | undefined): string => {
  if (!val) return ""
  // Handles both "2024-01-15" and "2024-01-15T00:00:00.000Z"
  return val.slice(0, 10)
}

interface TaskFormProps {
  userId: string
  task?: Task
  onSuccess?: () => void
}

export const TaskForm = ({ userId, task, onSuccess }: TaskFormProps) => {
  const isEditing = !!task

  const [createTask, { loading: createLoading, error: createError }] = useRequest(tasksService.createTask)
  const [updateTask, { loading: updateLoading, error: updateError }] = useRequest(tasksService.updateTask)

  const isLoading = createLoading || updateLoading
  const error = createError || updateError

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

  const onSubmit = async (data: TaskFormValues) => {
    try {
      if (isEditing) {
        await updateTask(task.id, data)
      } else {
        await createTask({ ...data, userId })
        toast.success('New task created')
        form.reset()
      }
      onSuccess?.()
    } catch {
      // error is handled by the hook
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Task title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Input
                  placeholder="Optional description"
                  {...field}
                  value={field.value ?? ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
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
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="done">Done</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField
            control={form.control}
            name="startDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Start Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} value={field.value ?? ""} />
                </FormControl>
                <FormDescription>When work begins</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="dueDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Due Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} value={field.value ?? ""} />
                </FormControl>
                <FormDescription>Hard deadline</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="estimatedDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Estimated Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} value={field.value ?? ""} />
                </FormControl>
                <FormDescription>Planned work date</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <FormLabel>Checklist</FormLabel>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => append({ text: "", checked: false })}
            >
              <IconPlus size={14} stroke={1.75} />
              Add item
            </Button>
          </div>

          {fields.length === 0 && (
            <p className="text-sm text-muted-foreground">No checklist items yet.</p>
          )}

          <div className="flex flex-col gap-2">
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center gap-2">
                <FormField
                  control={form.control}
                  name={`checklist.${index}.checked`}
                  render={({ field: checkField }) => (
                    <FormControl>
                      <input
                        type="checkbox"
                        checked={checkField.value}
                        onChange={checkField.onChange}
                        className="h-4 w-4 rounded border-border accent-primary cursor-pointer"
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
                          placeholder="Checklist item"
                          {...textField}
                          className={form.watch(`checklist.${index}.checked`) ? "line-through text-muted-foreground" : ""}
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
                  className="text-muted-foreground hover:text-destructive shrink-0"
                >
                  <IconTrash size={14} stroke={1.75} />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {error && (
          <p className="text-sm text-destructive">{error.message}</p>
        )}

        <Button type="submit" className="self-end" disabled={isLoading}>
          {isLoading
            ? <Loader />
            : <IconDeviceFloppy size={16} stroke={1.75} />
          }
          {isEditing ? 'Save changes' : 'Save task'}
        </Button>
      </form>
    </Form>
  )
}
