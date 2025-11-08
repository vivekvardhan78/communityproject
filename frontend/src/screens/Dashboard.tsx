import { Card, CardContent, Typography } from '@mui/material'
import Grid from '@mui/material/Grid'
import heroImg from '../assets/hero.jpg'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import AppLayout from '../components/AppLayout'
import { useEffect, useState } from 'react'
import { api } from '../api/client'

type TrendPoint = { month: string; yield: number }

export default function Dashboard() {
  const [trend, setTrend] = useState<TrendPoint[]>([])
  const [kpis, setKpis] = useState<{ avgYield: number; waterUseChangePct: number; fertilizerCostPerHa: number; pestRisk: string } | null>(null)
  const [today, setToday] = useState<{ weather: string; soilMoisturePct: number; alertsCount: number } | null>(null)

  useEffect(() => {
    let isMounted = true
    api.get('/dashboard').then(({ data }) => {
      if (!isMounted) return
      setTrend(data.trend)
      setKpis(data.kpis)
      setToday(data.today)
    }).catch(() => {
      // keep silent fallback
    })
    return () => { isMounted = false }
  }, [])

  return (
    <AppLayout>
      <div className="page dashboard">
        <Typography variant="h5" className="page-title">Overview</Typography>
        <Card className="hero-card" sx={{ mb: 2 }}>
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={8}>
                <Typography variant="h3" sx={{ mb: 1 }}>Welcome to Crop Advisory</Typography>
                <Typography color="text.secondary">AI-powered yield predictions and smart recommendations to boost productivity.</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <img src={heroImg} alt="Agriculture" style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block', borderRadius: 12 }} />
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <Grid container spacing={2} sx={{ mb: 2 }}>
          {[
            { label: 'Avg Yield', value: kpis ? `${kpis.avgYield} t/ha` : '—' },
            { label: 'Water Use', value: kpis ? `${kpis.waterUseChangePct}% vs last month` : '—' },
            { label: 'Fertilizer Cost', value: kpis ? `₹${kpis.fertilizerCostPerHa.toLocaleString()}/ha` : '—' },
            { label: 'Pest Risk', value: kpis ? kpis.pestRisk : '—' },
          ].map(kpi => (
            <Grid item xs={12} sm={6} md={3} key={kpi.label}>
              <Card>
                <CardContent>
                  <Typography variant="body2" color="text.secondary">{kpi.label}</Typography>
                  <Typography variant="h6">{kpi.value}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Card className="card-chart">
              <CardContent>
                <Typography variant="h6" className="section-title">Yield Trend (t/ha)</Typography>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={trend.length ? trend : []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="yield" stroke="#2e7d32" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card className="card-summary">
              <CardContent>
                <Typography variant="h6" className="section-title">Today</Typography>
                {today ? (
                  <>
                    <div className="metric"><span>Weather</span><strong>{today.weather}</strong></div>
                    <div className="metric"><span>Soil moisture</span><strong>{today.soilMoisturePct}%</strong></div>
                    <div className="metric"><span>Alerts</span><strong>{today.alertsCount} recommendations</strong></div>
                  </>
                ) : (
                  <Typography color="text.secondary">Loading…</Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </div>
    </AppLayout>
  )
}


