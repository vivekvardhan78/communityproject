import { Router } from 'express'
import { requireAuth } from '../middleware/auth'
import { findUserByEmail } from '../data/users'
import { z } from 'zod'

const router = Router()

router.get('/me', requireAuth(), (req, res) => {
  const user = (req as any).user as { email?: string }
  if (!user?.email) return res.status(404).json({ error: 'Not found' })
  const found = findUserByEmail(user.email)
  if (!found) return res.status(404).json({ error: 'Not found' })
  res.json({ id: found.id, email: found.email, name: found.name, role: found.role })
})

const UpdateSchema = z.object({ name: z.string().min(2) })

router.put('/me', requireAuth(), (req, res) => {
  const user = (req as any).user as { email?: string }
  if (!user?.email) return res.status(404).json({ error: 'Not found' })
  const parsed = UpdateSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' })
  const found = findUserByEmail(user.email)
  if (!found) return res.status(404).json({ error: 'Not found' })
  found.name = parsed.data.name
  res.json({ id: found.id, email: found.email, name: found.name, role: found.role })
})

const PrefsSchema = z.object({
  pushEnabled: z.boolean(),
  offlineEnabled: z.boolean(),
  language: z.string().min(2),
})

router.get('/me/preferences', requireAuth(), (req, res) => {
  const user = (req as any).user as { email?: string }
  if (!user?.email) return res.status(404).json({ error: 'Not found' })
  const found = findUserByEmail(user.email)
  if (!found) return res.status(404).json({ error: 'Not found' })
  res.json(found.preferences || { pushEnabled: true, offlineEnabled: true, language: 'en' })
})

router.put('/me/preferences', requireAuth(), (req, res) => {
  const user = (req as any).user as { email?: string }
  if (!user?.email) return res.status(404).json({ error: 'Not found' })
  const parsed = PrefsSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' })
  const found = findUserByEmail(user.email)
  if (!found) return res.status(404).json({ error: 'Not found' })
  found.preferences = parsed.data
  res.json(found.preferences)
})

export default router


