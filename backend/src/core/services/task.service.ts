import type { TaskRepository } from '../repositories/task.repository'
import type { CreateTaskInput } from '../types/task'

// Pure business logic. No Express, no postgres — just the rules.
export class TaskService {
  constructor(private readonly db: TaskRepository) {}

  getAll() {
    return this.db.findAll()
  }

  getById(id: number) {
    return this.db.findById(id)
  }

  create(input: CreateTaskInput) {
    if (!input.title.trim()) throw new Error('Title cannot be empty')
    return this.db.create(input)
  }

  complete(id: number) {
    return this.db.markDone(id)
  }

  delete(id: number) {
    return this.db.delete(id)
  }
}
