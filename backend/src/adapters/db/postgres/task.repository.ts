import type { Sql } from 'postgres'
import type { TaskRepository } from '../../../core/repositories/task.repository'
import type { Task, CreateTaskInput, UpdateTaskInput } from '../../../core/types/task'

const TASK_COLUMNS = `
  id,
  title,
  description,
  priority,
  status,
  start_date AS "startDate",
  due_date AS "dueDate",
  estimated_date AS "estimatedDate",
  parent_task_id AS "parentTaskId",
  checklist,
  user_id AS "userId",
  created_at AS "createdAt",
  updated_at AS "updatedAt"
`

export class PostgresTaskRepository implements TaskRepository {
  constructor(private readonly sql: Sql) {}

  async findAll(): Promise<Task[]> {
    return this.sql<Task[]>`
      SELECT ${this.sql.unsafe(TASK_COLUMNS)}
      FROM tasks
      ORDER BY created_at DESC
    `
  }

  async findById(id: string): Promise<Task | null> {
    const rows = await this.sql<Task[]>`
      SELECT ${this.sql.unsafe(TASK_COLUMNS)}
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
        start_date,
        due_date,
        estimated_date,
        parent_task_id,
        checklist,
        user_id
      )
      VALUES (
        ${input.title},
        ${input.description},
        ${input.priority},
        ${input.status},
        ${input.startDate ?? null},
        ${input.dueDate},
        ${input.estimatedDate},
        ${input.parentTaskId ?? null},
        ${this.sql.json(input.checklist ?? [])},
        ${input.userId}
      )
      RETURNING ${this.sql.unsafe(TASK_COLUMNS)}
    `
    return rows[0]
  }

  async update(id: string, input: UpdateTaskInput): Promise<Task | null> {
    const rows = await this.sql<Task[]>`
      UPDATE tasks
      SET
        title = COALESCE(${input.title ?? null}, title),
        description = COALESCE(${input.description ?? null}, description),
        priority = COALESCE(${input.priority ?? null}, priority),
        status = COALESCE(${input.status ?? null}, status),
        start_date = COALESCE(${input.startDate ?? null}, start_date),
        due_date = COALESCE(${input.dueDate ?? null}, due_date),
        estimated_date = COALESCE(${input.estimatedDate ?? null}, estimated_date),
        checklist = COALESCE(${input.checklist !== undefined ? this.sql.json(input.checklist) : null}, checklist),
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING ${this.sql.unsafe(TASK_COLUMNS)}
    `
    return rows[0] ?? null
  }

  async markDone(id: string): Promise<Task | null> {
    const rows = await this.sql<Task[]>`
      UPDATE tasks
      SET status = 'done', updated_at = NOW()
      WHERE id = ${id}
      RETURNING ${this.sql.unsafe(TASK_COLUMNS)}
    `
    return rows[0] ?? null
  }

  async delete(id: string): Promise<void> {
    await this.sql`DELETE FROM tasks WHERE id = ${id}`
  }
}
