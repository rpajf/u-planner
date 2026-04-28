import type { Task, CreateTaskInput } from '../types/task'

// This is the contract. Any DB implementation must satisfy this.
export interface TaskRepository {
  findAll(): Promise<Task[]>
  findById(id: number): Promise<Task | null>
  create(input: CreateTaskInput): Promise<Task>
  markDone(id: number): Promise<Task | null>
  delete(id: number): Promise<void>
}
