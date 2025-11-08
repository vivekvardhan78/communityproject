import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import type { RouteObject } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'

const Dashboard = lazy(() => import('./screens/Dashboard'))
const Predictions = lazy(() => import('./screens/Predictions'))
const Optimization = lazy(() => import('./screens/Optimization'))
const Alerts = lazy(() => import('./screens/Alerts'))
const Settings = lazy(() => import('./screens/Settings'))
const Login = lazy(() => import('./screens/Login'))
const Signup = lazy(() => import('./screens/Signup'))
const Home = lazy(() => import('./screens/Home'))

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/predictions',
    element: (
      <ProtectedRoute>
        <Predictions />
      </ProtectedRoute>
    ),
  },
  {
    path: '/optimization',
    element: (
      <ProtectedRoute>
        <Optimization />
      </ProtectedRoute>
    ),
  },
  {
    path: '/alerts',
    element: (
      <ProtectedRoute>
        <Alerts />
      </ProtectedRoute>
    ),
  },
  {
    path: '/settings',
    element: (
      <ProtectedRoute>
        <Settings />
      </ProtectedRoute>
    ),
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
]

export const router = createBrowserRouter(routes)


