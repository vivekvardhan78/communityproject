import { Box, Button, Card, CardContent, MenuItem, TextField, Typography, Alert, Grid } from '@mui/material'
import { useForm } from 'react-hook-form'
import { api } from '../api/client'
import { useAuthStore } from '../store/auth'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

type SignupForm = { email: string; password: string; name: string; role: 'farmer' | 'officer' | 'admin' }

import heroImg from '../assets/hero.jpg'

export default function Signup() {
  const { register, handleSubmit } = useForm<SignupForm>({ defaultValues: { role: 'farmer' } })
  const login = useAuthStore(s => s.login)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const onSubmit = async (data: SignupForm) => {
    setError(null)
    try {
      const res = await api.post('/auth/signup', data)
      login({ token: res.data.token, role: res.data.role })
      navigate('/dashboard')
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Signup failed')
    }
  }

  return (
    <Box className="auth-wrapper">
      <Grid container spacing={2} className="auth-grid" justifyContent="center" paddingLeft={45}>
        <Grid item xs={12} sm={8} md={6} lg={5}>
          <Card className="auth-card">
            <CardContent>
              <Typography variant="h5" className="auth-title">Create account</Typography>
              <Typography variant="body2" className="auth-subtitle">Join to get AI-powered crop insights.</Typography>
              <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                <TextField fullWidth label="Name" sx={{ mb: 2 }} {...register('name', { required: true })} />
                <TextField fullWidth label="Email" sx={{ mb: 2 }} {...register('email', { required: true })} />
                <TextField fullWidth type="password" label="Password" sx={{ mb: 2 }} {...register('password', { required: true, minLength: 6 })} />
                <TextField fullWidth select label="Role" sx={{ mb: 2 }} {...register('role', { required: true })}>
                  <MenuItem value="farmer">Farmer</MenuItem>
                  <MenuItem value="officer">Officer</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </TextField>
                <Button type="submit" variant="contained" fullWidth>Sign up</Button>
              </form>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}


