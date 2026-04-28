export type Task = {
  id: number
  title: string
  done: boolean
  createdAt: Date
}

export type CreateTaskInput = {
  title: string
}
