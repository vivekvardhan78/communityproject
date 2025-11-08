import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export type UserRole = 'farmer' | 'officer' | 'admin'

export function requireAuth(allowed?: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : null
    if (!token) return res.status(401).json({ error: 'Unauthorized' })
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret') as { role?: UserRole }
      if (allowed && payload.role && !allowed.includes(payload.role)) {
        return res.status(403).json({ error: 'Forbidden' })
      }
      ;(req as any).user = payload
      next()
    } catch {
      return res.status(401).json({ error: 'Unauthorized' })
    }
  }
}



