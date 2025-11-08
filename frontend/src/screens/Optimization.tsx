import { Card, CardContent, Typography, TextField, MenuItem, Button, Grid, Divider, Chip, Alert, Stack } from '@mui/material'
import AppLayout from '../components/AppLayout'
import { useState } from 'react'
import { api } from '../api/client'

export default function Optimization() {
  const [form, setForm] = useState({ crop: 'wheat', targetYield: 3.5, maxWaterPerWeek: '', fertilizerBudget: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ schedule: { week: number; waterMm: number }[]; fertilizerPlan: { ureaKgPerHa: number; dapKgPerHa: number }; notes: string } | null>(null)

  async function onOptimize() {
    setError(null)
    setLoading(true)
    setResult(null)
    try {
      const payload = {
        crop: form.crop,
        targetYield: Number(form.targetYield),
        maxWaterPerWeek: form.maxWaterPerWeek === '' ? undefined : Number(form.maxWaterPerWeek),
        fertilizerBudget: form.fertilizerBudget === '' ? undefined : Number(form.fertilizerBudget),
      }
      const { data } = await api.post('/optimize', payload)
      setResult({ schedule: data.schedule, fertilizerPlan: data.fertilizerPlan, notes: data.notes })
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Optimization failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppLayout>
      <div className="page optimization">
        <Typography variant="h5" className="page-title">Optimization</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={5}>
            <Card className="card-form">
              <CardContent>
                <TextField fullWidth select label="Crop" sx={{ mb: 2 }} value={form.crop} onChange={(e) => setForm({ ...form, crop: e.target.value })}>
                <MenuItem value="wheat">Wheat</MenuItem>
                <MenuItem value="rice">Rice</MenuItem>
                <MenuItem value="maize">Maize</MenuItem>
                </TextField>
                <TextField fullWidth type="number" label="Target Yield (t/ha)" sx={{ mb: 2 }} value={form.targetYield} onChange={(e) => setForm({ ...form, targetYield: Number(e.target.value) })} />
                
                <Divider sx={{ my: 2 }}><Chip label="Constraints" size="small"/></Divider>
                <TextField fullWidth type="number" label="Max water (mm/week)" sx={{ mb: 2 }} value={form.maxWaterPerWeek} onChange={(e) => setForm({ ...form, maxWaterPerWeek: e.target.value })} />
                <TextField fullWidth type="number" label="Fertilizer budget (₹/ha)" sx={{ mb: 2 }} value={form.fertilizerBudget} onChange={(e) => setForm({ ...form, fertilizerBudget: e.target.value })} />
                <Stack direction="row" spacing={2} alignItems="center">
                  <Button onClick={onOptimize} disabled={loading} variant="contained" className="btn-primary">{loading ? 'Optimizing...' : 'Optimize'}</Button>
                  {error && <Alert severity="error" sx={{ py: 0 }}>{error}</Alert>}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={7}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Card className="card-result">
                  <CardContent>
                    <Typography variant="h6" className="section-title">Fertilizer Plan</Typography>
                    {result ? (
                      <ul className="bullets">
                        <li>Urea: {result.fertilizerPlan.ureaKgPerHa} kg/ha</li>
                        <li>DAP: {result.fertilizerPlan.dapKgPerHa} kg/ha</li>
                        <li>{result.notes}</li>
                      </ul>
                    ) : (
                      <Typography color="text.secondary">Run optimization to see plan.</Typography>
                    )}
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" className="section-title">Irrigation Schedule</Typography>
                    {result ? (
                      <ul className="bullets">
                        {result.schedule.map((s) => (
                          <li key={s.week}>Week {s.week}: {s.waterMm} mm</li>
                        ))}
                      </ul>
                    ) : (
                      <Typography color="text.secondary">Run optimization to see schedule.</Typography>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </div>
    </AppLayout>
  )
}


