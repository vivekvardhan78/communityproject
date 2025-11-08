import { Box, Button, Card, CardContent, TextField, Typography, Alert, Stack, Grid } from '@mui/material'
import { useForm } from 'react-hook-form'
import { useAuthStore } from '../store/auth'
import { useTranslation } from 'react-i18next'
import { api } from '../api/client'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

type LoginForm = { email: string; password: string }

import heroImg from '../assets/hero.jpg'

export default function Login() {
  const { register, handleSubmit } = useForm<LoginForm>()
  const login = useAuthStore(s => s.login)
  const { t, i18n } = useTranslation()
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const onSubmit = async (data: LoginForm) => {
    setError(null)
    try {
      const res = await api.post('/auth/login', data)
      login({ token: res.data.token, role: res.data.role })
      navigate('/dashboard')
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Login failed')
    }
  }

  return (
    <Box className="auth-wrapper">
      <Grid container spacing={2} className="auth-grid" justifyContent="center" paddingLeft={45}>
        <Grid item xs={12} sm={8} md={6} lg={5}>
          <Card className="auth-card">
            <CardContent>
              <Typography variant="h5" className="auth-title">{t('nav.login')}</Typography>
              <Typography variant="body2" className="auth-subtitle">Access your account to view predictions and alerts.</Typography>
              <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                <TextField fullWidth label={t('auth.email')} sx={{ mb: 2 }} {...register('email', { required: true })} />
                <TextField fullWidth type="password" label={t('auth.password')} sx={{ mb: 2 }} {...register('password', { required: true })} />
                <Button type="submit" variant="contained" fullWidth>{t('auth.login')}</Button>
              </form>
              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <Button variant="outlined" onClick={() => i18n.changeLanguage('en')}>EN</Button>
                <Button variant="outlined" onClick={() => i18n.changeLanguage('hi')}>हिंदी</Button>
                <Box sx={{ flexGrow: 1 }} />
                <Button component={Link} to="/signup">Create account</Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}


