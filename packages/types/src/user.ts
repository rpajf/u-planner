export type UserRole = 'user' | 'admin'

export type User = {
  id: string
  name: string
  email: string
  role: UserRole
  country: string | null
  createdAt: Date
  updatedAt: Date
}

export type CreateUserInput = {
  name: string
  email: string
  password: string
  role?: UserRole
  country?: string
}
