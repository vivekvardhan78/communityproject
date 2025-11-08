import { Card, CardContent, FormControlLabel, Switch, Typography, Grid, TextField, Button, Alert, MenuItem, Stack } from '@mui/material'
import { useEffect, useState } from 'react'
import { api } from '../api/client'
import { useAuthStore } from '../store/auth'
import AppLayout from '../components/AppLayout'
// duplicate import removed

export default function Settings() {
  const [pushEnabled, setPushEnabled] = useState(true)
  const [offlineEnabled, setOfflineEnabled] = useState(true)
  const [language, setLanguage] = useState('en')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const token = useAuthStore(s => s.token)

  useEffect(() => {
    if (!token) return
    api.get('/users/me').then(res => {
      setName(res.data.name || '')
      setEmail(res.data.email || '')
    }).catch(() => {})
    api.get('/users/me/preferences').then(res => {
      setPushEnabled(!!res.data.pushEnabled)
      setOfflineEnabled(!!res.data.offlineEnabled)
      setLanguage(res.data.language || 'en')
    }).catch(() => {})
  }, [token])

  return (
    <AppLayout>
      <div className="page settings">
        <Typography variant="h5" className="page-title">Settings</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Card className="card-form">
              <CardContent>
                <Typography variant="h6" className="section-title">Profile</Typography>
                {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
                <TextField fullWidth label="Name" sx={{ mb: 2 }} value={name} onChange={(e) => setName(e.target.value)} />
                <TextField fullWidth label="Email" sx={{ mb: 2 }} value={email} disabled />
                <Button variant="contained" onClick={async () => {
                  try {
                    await api.put('/users/me', { name })
                    setMessage('Profile updated')
                    setTimeout(() => setMessage(null), 2000)
                  } catch {}
                }}>Save</Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card className="card-form">
              <CardContent>
                <Typography variant="h6" className="section-title">Preferences</Typography>
                <FormControlLabel control={<Switch checked={pushEnabled} onChange={(e) => setPushEnabled(e.target.checked)} />} label="Enable push notifications" />
                <FormControlLabel control={<Switch checked={offlineEnabled} onChange={(e) => setOfflineEnabled(e.target.checked)} />} label="Enable offline mode" />
                <TextField select fullWidth label="Language" sx={{ mt: 2 }} value={language} onChange={(e) => setLanguage(e.target.value)}>
                  <MenuItem value="en">English</MenuItem>
                  <MenuItem value="hi">हिंदी</MenuItem>
                </TextField>
                <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                  <Button variant="contained" onClick={async () => {
                    try {
                      await api.put('/users/me/preferences', { pushEnabled, offlineEnabled, language })
                      setMessage('Preferences saved')
                      setTimeout(() => setMessage(null), 2000)
                    } catch {}
                  }}>Save Preferences</Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </div>
    </AppLayout>
  )
}


