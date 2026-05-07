import type { Task, CreateTaskInput, UpdateTaskInput } from '../types/task'

// This is the contract. Any DB implementation must satisfy this.
export interface TaskRepository {
  findAll(): Promise<Task[]>
  findById(id: string): Promise<Task | null>
  create(input: CreateTaskInput): Promise<Task>
  update(id: string, input: UpdateTaskInput): Promise<Task | null>
  markDone(id: string): Promise<Task | null>
  delete(id: string): Promise<void>
}
