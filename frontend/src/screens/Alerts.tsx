import { Card, CardContent, List, ListItem, ListItemText, Typography, Chip, Stack, TextField, MenuItem, Badge, Box, Divider, Button, Dialog, DialogTitle, DialogContent } from '@mui/material'
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive'
import WaterDropIcon from '@mui/icons-material/WaterDrop'
import ScienceIcon from '@mui/icons-material/Science'
import BugReportIcon from '@mui/icons-material/BugReport'
import PriorityHighIcon from '@mui/icons-material/PriorityHigh'
import AppLayout from '../components/AppLayout'
import { useEffect, useState } from 'react'
import { api } from '../api/client'

type AlertItem = { id: number; title: string; desc: string; type: 'irrigation' | 'fertilizer' | 'pest'; severity: 'low' | 'medium' | 'high'; time: string }
const initial: AlertItem[] = []

export default function Alerts() {
  const [filter, setFilter] = useState<'all' | 'irrigation' | 'fertilizer' | 'pest'>('all')
  const [sort, setSort] = useState<'recent' | 'severity'>('recent')
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState<AlertItem | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [items, setItems] = useState<AlertItem[]>(initial)

  useEffect(() => {
    let isMounted = true
    setLoading(true)
    setError(null)
    api.get('/alerts')
      .then(({ data }) => {
        if (isMounted) setItems(data.alerts as AlertItem[])
      })
      .catch((e) => setError(e?.response?.data?.error || 'Failed to load alerts'))
      .finally(() => setLoading(false))
    return () => { isMounted = false }
  }, [])

  const filtered = items
    .filter(a => (filter === 'all' ? true : a.type === filter))
    .filter(a => (search ? (a.title + ' ' + a.desc).toLowerCase().includes(search.toLowerCase()) : true))
    .sort((a, b) => sort === 'severity'
      ? severityRank(b.severity) - severityRank(a.severity)
      : 0)

  return (
    <AppLayout>
      <div className="page alerts">
        <Typography variant="h5" className="page-title">Alerts & Notifications</Typography>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={1} sx={{ mb: 2 }}>
          <Chip label="All" color={filter==='all' ? 'primary' : 'default'} variant="outlined" onClick={() => setFilter('all')} />
          <Chip label="Irrigation" color={filter==='irrigation' ? 'primary' : 'default'} variant="outlined" onClick={() => setFilter('irrigation')} />
          <Chip label="Fertilizer" color={filter==='fertilizer' ? 'primary' : 'default'} variant="outlined" onClick={() => setFilter('fertilizer')} />
          <Chip label="Pest" color={filter==='pest' ? 'primary' : 'default'} variant="outlined" onClick={() => setFilter('pest')} />
          <Box sx={{ display: 'flex', gap: 1, ml: { md: 'auto' } }}>
            <TextField size="small" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
            <TextField select size="small" sx={{ width: 160 }} value={sort} onChange={(e) => setSort(e.target.value as any)}>
              <MenuItem value="recent">Most recent</MenuItem>
              <MenuItem value="severity">Severity</MenuItem>
            </TextField>
          </Box>
        </Stack>
        <Card className="card-list">
          <CardContent>
            {error && <Typography color="error" sx={{ mb: 1 }}>{error}</Typography>}
            {loading && <Typography color="text.secondary">Loading…</Typography>}
            <List className="list-plain">
              {filtered.map(a => (
                <ListItem key={a.id} divider className="list-item" onClick={() => setOpen(a)} sx={{ cursor: 'pointer' }}>
                  <Badge color={badgeColor(a.severity)} variant="dot" sx={{ mr: 2 }}>
                    {typeIcon(a.type)}
                  </Badge>
                  <ListItemText primary={a.title} secondary={
                    <>
                      <Typography component="span" variant="body2" color="text.secondary">{a.desc}</Typography>
                      <Divider flexItem sx={{ my: 1 }} />
                      <Typography component="span" variant="caption" color="text.secondary">{a.time} • Severity: {a.severity}</Typography>
                    </>
                  } />
                  <Button size="small">View</Button>
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>

        <Dialog open={!!open} onClose={() => setOpen(null)} fullWidth maxWidth="sm">
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <PriorityHighIcon />
              <span>{open?.title}</span>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Typography sx={{ mb: 1 }}>{open?.desc}</Typography>
            <Typography variant="body2" color="text.secondary">Type: {open?.type} • Severity: {open?.severity} • {open?.time}</Typography>
            <Divider sx={{ my: 2 }} />
            <Typography variant="body2">Action: Follow recommended schedule and confirm in Optimization page.</Typography>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  )
}

function badgeColor(severity: AlertItem['severity']) {
  switch (severity) {
    case 'high': return 'error'
    case 'medium': return 'warning'
    default: return 'success'
  }
}

function severityRank(sev: AlertItem['severity']) {
  return sev === 'high' ? 3 : sev === 'medium' ? 2 : 1
}

function typeIcon(type: AlertItem['type']) {
  if (type === 'irrigation') return <WaterDropIcon />
  if (type === 'fertilizer') return <ScienceIcon />
  return <BugReportIcon />
}


