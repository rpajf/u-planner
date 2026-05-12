import type { TaskRepository } from '@core/repositories/task.repository'
import type { Task, CreateTaskInput, UpdateTaskInput } from '@core/types/task'

// Useful for development and tests — no database needed.
export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = []

  async findAll() {
    return this.tasks
  }

  async findById(id: string) {
    return this.tasks.find(t => t.id === id) ?? null
  }

  async create(input: CreateTaskInput) {
    const now = new Date()
    const task: Task = {
      id: crypto.randomUUID(),
      title: input.title,
      description: input.description,
      priority: input.priority,
      status: input.status,
      startDate: input.startDate,
      dueDate: input.dueDate,
      estimatedDate: input.estimatedDate,
      parentTaskId: input.parentTaskId ?? null,
      checklist: input.checklist ?? [],
      userId: input.userId,
      createdAt: now,
      updatedAt: now,
    }
    this.tasks.push(task)
    return task
  }

  async update(id: string, input: UpdateTaskInput) {
    const task = this.tasks.find(t => t.id === id)
    if (!task) return null
    Object.assign(task, { ...input, updatedAt: new Date() })
    return task
  }

  async markDone(id: string) {
    const task = this.tasks.find(t => t.id === id)
    if (!task) return null
    task.status = 'done'
    task.updatedAt = new Date()
    return task
  }

  async delete(id: string) {
    this.tasks = this.tasks.filter(t => t.id !== id)
  }
}
