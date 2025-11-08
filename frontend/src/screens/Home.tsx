import { Box, Button, Card, CardContent, Container, Typography, Grid, Stack } from '@mui/material'
import { Link } from 'react-router-dom'
import heroImg from '../assets/hero.jpg'

export default function Home() {
  return (
    <Box sx={{ minHeight: '100vh', p: { xs: 2, md: 4 } }}>
      <Container maxWidth="lg">
        <Card className="hero-card" sx={{ mb: 3 }}>
          <CardContent sx={{ p: 0 }}>
            <div className="hero-banner" style={{ backgroundImage: `url(${heroImg})` }}>
              <div className="hero-overlay" />
              <div className="hero-content">
                <Typography variant="h3">AI-Powered Crop Advisory</Typography>
                <Typography sx={{ opacity: 0.95, maxWidth: 640 }}>
                  Boost productivity with yield predictions, irrigation & fertilizer optimization, and timely alerts — online and offline.
                </Typography>
                <div className="hero-actions">
                  <Button component={Link} to="/signup" variant="contained">Get started</Button>
                  <Button component={Link} to="/login" variant="outlined" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,.6)' }}>Login</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Grid container spacing={2} className="features">
              <Grid item xs={12} md={4}>
                <div className="feature">
                  <div className="feature-badge">Yield</div>
                  <Typography variant="h6">Accurate yield predictions</Typography>
                  <Typography color="text.secondary">Ensemble models (RF/GBM/ANN) tuned for crops and regions.</Typography>
                </div>
              </Grid>
              <Grid item xs={12} md={4}>
                <div className="feature">
                  <div className="feature-badge">Optimize</div>
                  <Typography variant="h6">Irrigation & fertilizer plans</Typography>
                  <Typography color="text.secondary">Optimization engine schedules water and nutrients to reduce cost.</Typography>
                </div>
              </Grid>
              <Grid item xs={12} md={4}>
                <div className="feature">
                  <div className="feature-badge">Alerts</div>
                  <Typography variant="h6">Smart alerts</Typography>
                  <Typography color="text.secondary">Weather, soil, and pest risk notifications in your language.</Typography>
                </div>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} className="stats">
              <div className="stat"><strong>50k+</strong><span>Predictions served</span></div>
              <div className="stat"><strong>15%</strong><span>Avg. cost savings</span></div>
              <div className="stat"><strong>10+</strong><span>Regional languages</span></div>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}



