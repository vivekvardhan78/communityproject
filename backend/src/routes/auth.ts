import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { createUser, findUserByEmail } from '../data/users'

const router = Router()

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
})

router.post('/login', (req, res) => {
  const parsed = LoginSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' })
  const { email, password } = parsed.data
  const existing = findUserByEmail(email)
  if (!existing) return res.status(401).json({ error: 'Invalid credentials' })
  const ok = bcrypt.compareSync(password, existing.passwordHash)
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
  const token = jwt.sign({ sub: existing.id, email: existing.email, role: existing.role }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' })
  res.json({ token, role: existing.role, user: { id: existing.id, email: existing.email, name: existing.name } })
})

const SignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  role: z.enum(['farmer', 'officer', 'admin']).default('farmer'),
})

router.post('/signup', async (req, res) => {
  const parsed = SignupSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' })
  try {
    const user = await createUser(parsed.data)
    const token = jwt.sign({ sub: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' })
    res.status(201).json({ token, role: user.role, user: { id: user.id, email: user.email, name: user.name } })
  } catch (e: any) {
    if (e?.message === 'UserExists') return res.status(409).json({ error: 'User already exists' })
    return res.status(500).json({ error: 'Internal error' })
  }
})

export default router


