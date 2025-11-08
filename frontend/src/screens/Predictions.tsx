import { Card, CardContent, MenuItem, TextField, Typography, Button, Grid, Divider, Chip, Alert, Stack } from '@mui/material'
import AppLayout from '../components/AppLayout'
import { useState } from 'react'
import { api } from '../api/client'

export default function Predictions() {
  const [form, setForm] = useState({ crop: 'wheat', region: 'default', area: 1, rainfall: '', temperature: '', soilPh: '', npkRatio: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ yieldPerHa: number; totalYield: number; model: string; inputs?: { rainfall?: number; temperature?: number; soilPh?: number; npkRatio?: number; area?: number }; recommendations?: { irrigation: string; fertilizer: string; pest: string } } | null>(null)

  async function onPredict() {
    setError(null)
    setLoading(true)
    setResult(null)
    try {
      const payload = {
        crop: form.crop,
        region: form.region,
        area: Number(form.area) || 1,
        rainfall: form.rainfall === '' ? undefined : Number(form.rainfall),
        temperature: form.temperature === '' ? undefined : Number(form.temperature),
        soilPh: form.soilPh === '' ? undefined : Number(form.soilPh),
        npkRatio: form.npkRatio === '' ? undefined : Number(form.npkRatio),
      }
      const { data } = await api.post('/predict', payload)
      setResult({ yieldPerHa: data.yieldPerHa, totalYield: data.totalYield, model: data.model, inputs: data.inputs, recommendations: data.recommendations })
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Prediction failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppLayout>
      <div className="page predictions">
        <Typography variant="h5" className="page-title">Yield Prediction</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={5}>
            <Card className="card-form">
              <CardContent>
                <TextField fullWidth select label="Crop" sx={{ mb: 2 }} value={form.crop} onChange={(e) => setForm({ ...form, crop: e.target.value })}>
                <MenuItem value="wheat">Wheat</MenuItem>
                <MenuItem value="rice">Rice</MenuItem>
                <MenuItem value="maize">Maize</MenuItem>
                </TextField>
                <TextField fullWidth label="Region" sx={{ mb: 2 }} value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
                <TextField fullWidth type="number" label="Area (ha)" sx={{ mb: 2 }} value={form.area} onChange={(e) => setForm({ ...form, area: Number(e.target.value) })} />
                
                <Divider sx={{ my: 2 }}><Chip label="Features" size="small"/></Divider>
                <Grid container spacing={1} >
                  <Grid item xs={6}><TextField fullWidth type="number" label="Rainfall (mm)" value={form.rainfall} onChange={(e) => setForm({ ...form, rainfall: e.target.value })} /></Grid>
                  <Grid item xs={6}><TextField fullWidth type="number" label="Temp (°C)" value={form.temperature} onChange={(e) => setForm({ ...form, temperature: e.target.value })} /></Grid>
                  <Grid item xs={6}><TextField fullWidth type="number" label="Soil pH" value={form.soilPh} onChange={(e) => setForm({ ...form, soilPh: e.target.value })} /></Grid>
                  <Grid item xs={6}><TextField fullWidth type="number" label="NPK Ratio" value={form.npkRatio} onChange={(e) => setForm({ ...form, npkRatio: e.target.value })} /></Grid>
                </Grid>
                <Stack direction="row" spacing={2} alignItems="center" paddingTop={2}>
                  <Button onClick={onPredict} disabled={loading} variant="contained" className="btn-primary">{loading ? 'Predicting...' : 'Predict'}</Button>
                  {error && <Alert severity="error" sx={{ py: 0 }}>{error}</Alert>}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={7}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Card className="card-result">
                  <CardContent>
                    <Typography variant="h6" className="section-title">Predicted Yield</Typography>
                    <Typography variant="h3" sx={{ mt: 1 }} className="big-number">{result ? `${result.yieldPerHa} t/ha` : '—'}</Typography>
                    {result && (
                      <Typography sx={{ mt: 1 }}>
                        Total: <strong>{result.totalYield}</strong> t for area <strong>{form.area}</strong> ha
                      </Typography>
                    )}
                    <Typography variant="body2" color="text.secondary">Model: {result ? result.model : '—'}</Typography>
                  </CardContent>
                </Card>
              </Grid>



              {/* <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" className="section-title">Inputs Used</Typography>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                      <Grid item xs={6} md={3}>
                        <Card className="card-result">
                          <CardContent>
                            <Typography color="text.secondary">Rainfall (mm)</Typography>
                            <Typography className="big-number" sx={{ mt: 1 }}>{result?.inputs?.rainfall ?? (form.rainfall !== '' ? Number(form.rainfall) : '—')}</Typography>
                          </CardContent>
                        </Card>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Card className="card-result">
                          <CardContent>
                            <Typography color="text.secondary">Temp (°C)</Typography>
                            <Typography className="big-number" sx={{ mt: 1 }}>{result?.inputs?.temperature ?? (form.temperature !== '' ? Number(form.temperature) : '—')}</Typography>
                          </CardContent>
                        </Card>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Card className="card-result">
                          <CardContent>
                            <Typography color="text.secondary">Soil pH</Typography>
                            <Typography className="big-number" sx={{ mt: 1 }}>{result?.inputs?.soilPh ?? (form.soilPh !== '' ? Number(form.soilPh) : '—')}</Typography>
                          </CardContent>
                        </Card>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Card className="card-result">
                          <CardContent>
                            <Typography color="text.secondary">NPK Ratio</Typography>
                            <Typography className="big-number" sx={{ mt: 1 }}>{result?.inputs?.npkRatio ?? (form.npkRatio !== '' ? Number(form.npkRatio) : '—')}</Typography>
                          </CardContent>
                        </Card>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid> */}
              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" className="section-title">Recommendations</Typography>
                    {result?.recommendations ? (
                      <ul className="bullets">
                        <li>Irrigation: {result.recommendations.irrigation}</li>
                        <li>Fertilizer: {result.recommendations.fertilizer}</li>
                        <li>Pest: {result.recommendations.pest}</li>
                      </ul>
                    ) : (
                      <Typography color="text.secondary">Run a prediction to see recommendations.</Typography>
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


