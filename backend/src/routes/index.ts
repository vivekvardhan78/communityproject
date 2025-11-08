import { Router } from 'express'
import auth from './auth'
import users from './users'
import { requireAuth } from '../middleware/auth'

const api = Router()

api.use('/auth', auth)
api.use('/users', users)

api.get('/profile', requireAuth(), (req, res) => {
  res.json({ user: (req as any).user })
})

// Dashboard summary data
api.get('/dashboard', requireAuth(), (_req, res) => {
  const now = new Date()
  const seed = now.getHours() + now.getDate()
  // pseudo-random deterministic values that change through the day
  const rand = (min: number, max: number, m = 997) => {
    const x = (seed * 37 + now.getMinutes()) % m
    return min + ((x % (max - min + 1)))
  }

  const avgYield = Number((2.8 + (rand(0, 12) / 10)).toFixed(1)) // 2.8 - 4.0
  const waterUseChangePct = (rand(-20, 5)) // -20 .. 5
  const fertilizerCostPerHa = 4500 + rand(0, 1200)
  const pestRisk = ['Low', 'Medium', 'High'][rand(0, 2)]

  const kpis = { avgYield, waterUseChangePct, fertilizerCostPerHa, pestRisk }

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const currentMonth = now.getMonth()
  const trend = new Array(6).fill(0).map((_, i) => ({
    month: months[(currentMonth - 5 + i + 12) % 12],
    yield: Number((2.0 + i * 0.3 + (rand(0, 5) / 10)).toFixed(2)),
  }))

  const temp = 22 + rand(0, 13) // 22-35
  const conditions = ['Clear', 'Cloudy', 'Light rain', 'Partly cloudy']
  const weather = `${temp}°C, ${conditions[rand(0, conditions.length - 1)]}`
  const soilMoisturePct = 15 + rand(0, 30) // 15-45

  const alertsItems = [
    { id: 1, type: 'irrigation' },
    ...(rand(0,1) ? [{ id: 2, type: 'fertilizer' }] : []),
    ...(rand(0,1) ? [{ id: 3, type: 'pest' }] : []),
  ]
  const alertsCount = alertsItems.length

  const today = { weather, soilMoisturePct, alertsCount }

  res.json({ kpis, trend, today })
})

// Simple deterministic prediction endpoint.
// Calculates yield based on crop, region, area and optional features.
// This is a placeholder model so the UI can function end-to-end.
api.post('/predict', requireAuth(), (req, res) => {
  const {
    crop = 'wheat',
    region = 'default',
    area = 1,
    rainfall,
    temperature,
    soilPh,
    npkRatio,
  } = req.body || {}

  // Base yields by crop (t/ha)
  const baseByCrop: Record<string, number> = {
    wheat: 3.2,
    rice: 4.1,
    maize: 3.6,
  }

  const base = baseByCrop[String(crop).toLowerCase()] ?? 3.0

  // Region adjustment (toy logic)
  const regionAdj = String(region).toLowerCase().includes('dry') ? -0.4 : String(region).toLowerCase().includes('delta') ? 0.3 : 0

  // Feature adjustments (simple linear terms)
  let featureAdj = 0
  if (typeof rainfall === 'number') {
    // assume ideal ~120 mm/month -> small penalty if far
    featureAdj += Math.max(-0.6, -Math.abs(rainfall - 120) / 400)
  }
  if (typeof temperature === 'number') {
    // ideal 22-26C
    featureAdj += Math.max(-0.5, -Math.abs(24 - temperature) / 50)
  }
  if (typeof soilPh === 'number') {
    featureAdj += soilPh >= 6 && soilPh <= 7.5 ? 0.2 : -0.2
  }
  if (typeof npkRatio === 'number') {
    featureAdj += Math.max(-0.3, -Math.abs(1 - npkRatio) / 10)
  }

  const yieldPerHa = Math.max(0.5, Number((base + regionAdj + featureAdj).toFixed(2)))
  const totalYield = Number((yieldPerHa * Number(area || 1)).toFixed(2))

  const recommendations = {
    irrigation: rainfall && rainfall < 80 ? 'Irrigate 25-30 mm within 48h' : 'Irrigation not urgent; monitor soil moisture',
    fertilizer: npkRatio && npkRatio < 0.9 ? 'Increase N; apply 40 kg/ha urea split doses' : 'Maintain current schedule; soil test in 2 weeks',
    pest: temperature && temperature > 28 ? 'Monitor for aphids; use traps and neem-based spray if needed' : 'Low pest pressure expected; continue scouting',
  }

  res.json({
    crop,
    region,
    area: Number(area || 1),
    yieldPerHa,
    totalYield,
    model: 'ToyLinear v0.1',
    inputs: { crop, region, area: Number(area || 1), rainfall, temperature, soilPh, npkRatio },
    recommendations,
  })
})

api.get('/recommendations', requireAuth(), (_req, res) => {
  res.json({
    irrigation: 'Apply 20-25 mm in 2 days based on forecast',
    fertilizer: 'Urea 60 kg/ha; DAP 40 kg/ha',
    pest: 'Monitor for stem borer; pheromone traps',
    rotation: 'Legume after cereal to improve nitrogen',
  })
})

// Dynamic alerts endpoint
api.get('/alerts', requireAuth(), (req, res) => {
  const now = new Date()
  const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600_000)
  const fmt = (d: Date) => {
    const diffH = Math.max(1, Math.round((now.getTime() - d.getTime()) / 3600_000))
    return `${diffH}h ago`
  }

  const items = [
    { id: 1, title: 'Irrigation due', desc: 'Soil moisture low; irrigate soon based on forecast.', type: 'irrigation', severity: 'medium', time: fmt(hoursAgo(3)) },
    { id: 2, title: 'Fertilizer window', desc: 'Apply top-dress urea 30 kg/ha this week.', type: 'fertilizer', severity: 'low', time: fmt(hoursAgo(26)) },
    { id: 3, title: 'Pest risk increased', desc: 'Humidity favors stem borer; deploy pheromone traps.', type: 'pest', severity: 'high', time: fmt(hoursAgo(6)) },
  ]

  const { type, severity } = req.query as { type?: string; severity?: string }
  const filtered = items.filter(a => (type ? a.type === type : true)).filter(a => (severity ? a.severity === severity : true))
  res.json({ alerts: filtered })
})

// Simple optimization endpoint that returns an irrigation and fertilizer plan
api.post('/optimize', requireAuth(), (req, res) => {
  const { crop = 'wheat', targetYield = 3.5, maxWaterPerWeek, fertilizerBudget } = req.body || {}

  const baseWater = 35 // mm/week baseline
  const yieldFactor = Math.max(0.8, Math.min(1.3, Number(targetYield) / 3.5))
  const allowedWater = typeof maxWaterPerWeek === 'number' ? Math.min(maxWaterPerWeek, baseWater * yieldFactor) : baseWater * yieldFactor

  const schedule = [
    { week: 1, waterMm: Number((allowedWater * 0.4).toFixed(1)) },
    { week: 2, waterMm: Number((allowedWater * 0.35).toFixed(1)) },
    { week: 3, waterMm: Number((allowedWater * 0.25).toFixed(1)) },
  ]

  const budget = typeof fertilizerBudget === 'number' ? fertilizerBudget : 3000
  const ureaKg = Math.round((yieldFactor * 50) * (budget / 3000))
  const dapKg = Math.round((yieldFactor * 35) * (budget / 3000))

  res.json({
    crop,
    targetYield: Number(targetYield),
    inputs: { maxWaterPerWeek, fertilizerBudget },
    schedule,
    fertilizerPlan: { ureaKgPerHa: ureaKg, dapKgPerHa: dapKg },
    notes: 'Toy optimization. Adjust using soil test and local advisories.',
  })
})

export default api



