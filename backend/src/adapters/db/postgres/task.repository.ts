import type { Sql } from 'postgres'
import type { TaskRepository } from '../../../core/repositories/task.repository'
import type { Task, CreateTaskInput } from '../../../core/types/task'

export class PostgresTaskRepository implements TaskRepository {
  constructor(private readonly sql: Sql) {}

  async findAll(): Promise<Task[]> {
    return this.sql<Task[]>`SELECT * FROM tasks ORDER BY created_at DESC`
  }

  async findById(id: number): Promise<Task | null> {
    const rows = await this.sql<Task[]>`SELECT * FROM tasks WHERE id = ${id}`
    return rows[0] ?? null
  }

  async create(input: CreateTaskInput): Promise<Task> {
    const rows = await this.sql<Task[]>`
      INSERT INTO tasks (title) VALUES (${input.title}) RETURNING *
    `
    return rows[0]
  }

  async markDone(id: number): Promise<Task | null> {
    const rows = await this.sql<Task[]>`
      UPDATE tasks SET done = true WHERE id = ${id} RETURNING *
    `
    return rows[0] ?? null
  }

  async delete(id: number): Promise<void> {
    await this.sql`DELETE FROM tasks WHERE id = ${id}`
  }
}
