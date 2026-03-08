import { Hono } from 'hono'
import { createClientSchema } from '@crb/shared'
import { requireRoles } from '../authorization.js'

export const clientRoutes = new Hono()

clientRoutes.use('*', requireRoles(['owner', 'secretary']))

clientRoutes.get('/', (c) => {
  return c.json({
    items: [],
    count: 0,
  })
})

clientRoutes.post('/', async (c) => {
  const payload = await c.req.json()
  const parsed = createClientSchema.safeParse(payload)

  if (!parsed.success) {
    return c.json(
      {
        error: 'Validation failed',
        issues: parsed.error.issues,
      },
      400,
    )
  }

  return c.json(
    {
      message: 'Client creation scaffolded.',
      client: parsed.data,
    },
    201,
  )
})
