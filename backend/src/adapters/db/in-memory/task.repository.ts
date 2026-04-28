import type { TaskRepository } from '../../../core/repositories/task.repository'
import type { Task, CreateTaskInput } from '../../../core/types/task'

// Useful for development and tests — no database needed.
export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = []
  private nextId = 1

  async findAll() {
    return this.tasks
  }

  async findById(id: number) {
    return this.tasks.find(t => t.id === id) ?? null
  }

  async create(input: CreateTaskInput) {
    const task: Task = {
      id: this.nextId++,
      title: input.title,
      done: false,
      createdAt: new Date(),
    }
    this.tasks.push(task)
    return task
  }

  async markDone(id: number) {
    const task = this.tasks.find(t => t.id === id)
    if (!task) return null
    task.done = true
    return task
  }

  async delete(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id)
  }
}
