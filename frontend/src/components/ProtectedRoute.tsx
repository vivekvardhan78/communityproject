import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth'
import type { UserRole } from '../store/auth'

export default function ProtectedRoute({ children, allow }: { children: JSX.Element; allow?: UserRole[] }) {
  const token = useAuthStore(s => s.token)
  const role = useAuthStore(s => s.role)
  if (!token) return <Navigate to="/login" replace />
  if (allow && role && !allow.includes(role)) return <Navigate to="/" replace />
  return children
}


