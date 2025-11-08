import { PropsWithChildren, useState } from 'react'
import { AppBar, Box, Container, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography, Button } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import DashboardIcon from '@mui/icons-material/Dashboard'
import InsightsIcon from '@mui/icons-material/Insights'
import AgricultureIcon from '@mui/icons-material/Agriculture'
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive'
import SettingsIcon from '@mui/icons-material/Settings'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth'

const drawerWidth = 260

export function AppLayout({ children }: PropsWithChildren) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const token = useAuthStore(s => s.token)
  const logout = useAuthStore(s => s.logout)

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { to: '/predictions', label: 'Predictions', icon: <InsightsIcon /> },
    { to: '/optimization', label: 'Optimization', icon: <AgricultureIcon /> },
    { to: '/alerts', label: 'Alerts', icon: <NotificationsActiveIcon /> },
    { to: '/settings', label: 'Settings', icon: <SettingsIcon /> },
  ]

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={() => setOpen((v) => !v)} sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            🧑‍🌾 AI-Powered Crop Advisory
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          {token ? (
            <Button color="inherit" onClick={() => { logout(); navigate('/login') }}>Logout</Button>
          ) : (
            <Button color="inherit" component={Link} to="/login">Login</Button>
          )}
        </Toolbar>
      </AppBar>

      <Drawer open={open} onClose={() => setOpen(false)} variant="temporary" ModalProps={{ keepMounted: true }}>
        <Box sx={{ width: drawerWidth }} role="presentation" onClick={() => setOpen(false)}>
          <Typography variant="h6" sx={{ p: 2 }}>Navigation</Typography>
          <Divider />
          <List>
            {navItems.map((item) => (
              <ListItemButton key={item.to} component={Link} to={item.to} selected={location.pathname === item.to}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 3 } }}>
        <Toolbar />
        <Container maxWidth="xl">
          {children}
          <Box component="footer" sx={{ mt: 4, mb: 2, bgcolor: '#202425', color: '#fff', borderRadius: 2, p: 2 }}>
            <Typography variant="body2">
              © {new Date().getFullYear()} AI-Powered Crop Advisory • Made for smarter, sustainable farming
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}

export default AppLayout


