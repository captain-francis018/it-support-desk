export type UserRole = 'client' | 'technician' | 'admin'

export interface User {
  id: number
  full_name: string
  email: string
  role: UserRole
}
