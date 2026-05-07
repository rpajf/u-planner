import type { TaskRepository } from '../repositories/task.repository'
import type { CreateTaskInput, UpdateTaskInput } from '../types/task'

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

// Pure business logic. No Express, no postgres — just the rules.
export class TaskService {
  constructor(private readonly db: TaskRepository) {}

  getAll() {
    return this.db.findAll()
  }

  getById(id: string) {
    return this.db.findById(id)
  }

  create(input: CreateTaskInput) {
    if (!input.title.trim()) throw new Error('Title cannot be empty')
    if (!UUID_PATTERN.test(input.userId)) {
      throw new Error('A valid user is required to create a task')
    }
    console.log('adsdds')
    return this.db.create(input)
  }

  update(id: string, input: UpdateTaskInput) {
    return this.db.update(id, input)
  }

  complete(id: string) {
    return this.db.markDone(id)
  }

  delete(id: string) {
    return this.db.delete(id)
  }
}
