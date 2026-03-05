import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { authRoutes } from './routes/auth.js'
import { clientRoutes } from './routes/clients.js'
import { healthRoutes } from './routes/health.js'

export const app = new Hono()

app.use('*', logger())
app.use(
  '*',
  cors({
    origin: process.env.WEB_ORIGIN ?? 'http://localhost:5173',
    credentials: true,
  }),
)

app.get('/api', (c) =>
  c.json({
    service: 'crb-ot-clinic-api',
    status: 'ok',
  }),
)

app.route('/api/health', healthRoutes)
app.route('/api/auth', authRoutes)
app.route('/api/clients', clientRoutes)
