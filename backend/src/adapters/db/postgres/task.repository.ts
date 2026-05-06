import type { Sql } from 'postgres'
import type { TaskRepository } from '../../../core/repositories/task.repository'
import type { Task, CreateTaskInput } from '../../../core/types/task'

export class PostgresTaskRepository implements TaskRepository {
  constructor(private readonly sql: Sql) {}

  async findAll(): Promise<Task[]> {
    return this.sql<Task[]>`
      SELECT
        id,
        title,
        description,
        priority,
        status,
        due_date AS "dueDate",
        estimated_date AS "estimatedDate",
        user_id AS "userId",
        created_at AS "createdAt",
        updated_at AS "updatedAt"
      FROM tasks
      ORDER BY created_at DESC
    `
  }

  async findById(id: string): Promise<Task | null> {
    const rows = await this.sql<Task[]>`
      SELECT
        id,
        title,
        description,
        priority,
        status,
        due_date AS "dueDate",
        estimated_date AS "estimatedDate",
        user_id AS "userId",
        created_at AS "createdAt",
        updated_at AS "updatedAt"
      FROM tasks
      WHERE id = ${id}
    `
    return rows[0] ?? null
  }

  async create(input: CreateTaskInput): Promise<Task> {
    const rows = await this.sql<Task[]>`
      INSERT INTO tasks (
        title,
        description,
        priority,
        status,
        due_date,
        estimated_date,
        user_id
      )
      VALUES (
        ${input.title},
        ${input.description},
        ${input.priority},
        ${input.status},
        ${input.dueDate},
        ${input.estimatedDate},
        ${input.userId}
      )
      RETURNING
        id,
        title,
        description,
        priority,
        status,
        due_date AS "dueDate",
        estimated_date AS "estimatedDate",
        user_id AS "userId",
        created_at AS "createdAt",
        updated_at AS "updatedAt"
    `
    return rows[0]
  }

  async markDone(id: string): Promise<Task | null> {
    const rows = await this.sql<Task[]>`
      UPDATE tasks
      SET status = 'done', updated_at = NOW()
      WHERE id = ${id}
      RETURNING
        id,
        title,
        description,
        priority,
        status,
        due_date AS "dueDate",
        estimated_date AS "estimatedDate",
        user_id AS "userId",
        created_at AS "createdAt",
        updated_at AS "updatedAt"
    `
    return rows[0] ?? null
  }

  async delete(id: string): Promise<void> {
    await this.sql`DELETE FROM tasks WHERE id = ${id}`
  }
}
