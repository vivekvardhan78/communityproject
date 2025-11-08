import bcrypt from 'bcryptjs'

export type UserRole = 'farmer' | 'officer' | 'admin'

export type User = {
  id: string
  email: string
  name: string
  role: UserRole
  passwordHash: string
  preferences?: {
    pushEnabled: boolean
    offlineEnabled: boolean
    language: string
  }
}

const users: User[] = []

export function seedAdmin() {
  if (!users.find(u => u.email === 'admin@demo.com')) {
    const passwordHash = bcrypt.hashSync('admin123', 10)
    users.push({ id: '1', email: 'admin@demo.com', name: 'Admin', role: 'admin', passwordHash, preferences: { pushEnabled: true, offlineEnabled: true, language: 'en' } })
  }
}

export async function createUser(params: { email: string; name: string; role: UserRole; password: string }) {
  const exists = users.find(u => u.email.toLowerCase() === params.email.toLowerCase())
  if (exists) throw new Error('UserExists')
  const passwordHash = await bcrypt.hash(params.password, 10)
  const user: User = { id: String(users.length + 1), email: params.email, name: params.name, role: params.role, passwordHash }
  users.push(user)
  return user
}

export function findUserByEmail(email: string) {
  return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null
}


