import type { Sql } from 'postgres'
import type { UserRepository } from '@core/repositories/user.repository'
import type { User, CreateUserInput, UpdateUserInput } from '@core/types/user'

export class PostgresUserRepository implements UserRepository {
  constructor(private readonly sql: Sql) {}

  async findAll(): Promise<User[]> {
    return this.sql<User[]>`SELECT * FROM users ORDER BY created_at DESC`
  }

  async findById(id: string): Promise<User | null> {
    const rows = await this.sql<User[]>`SELECT * FROM users WHERE id = ${id}`
    return rows[0] ?? null
  }

  async findByEmail(email: string): Promise<User | null> {
    const rows = await this.sql<User[]>`SELECT * FROM users WHERE email = ${email}`
    return rows[0] ?? null
  }

  async create(input: CreateUserInput): Promise<User> {
    const rows = await this.sql<User[]>`
      INSERT INTO users (name, email, password, country)
      VALUES (${input.name}, ${input.email}, ${input.password}, ${input.country})
      RETURNING *
    `
    return rows[0]
  }

  async update(id: string, input: UpdateUserInput): Promise<User | null> {
    const rows = await this.sql<User[]>`
      UPDATE users
      SET
        name       = COALESCE(${input.name ?? null}, name),
        country    = COALESCE(${input.country ?? null}, country),
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `
    return rows[0] ?? null
  }

  async delete(id: string): Promise<void> {
    await this.sql`DELETE FROM users WHERE id = ${id}`
  }
}
