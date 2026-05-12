export type User = {
  name: string
  password: string
  email: string
  id: string
  country: string 
  role: 'user' | 'admin'
} 