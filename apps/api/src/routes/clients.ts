import { Hono } from 'hono'
import { z } from 'zod'

const createClientSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  guardianName: z.string().min(1),
  guardianPhone: z.string().min(1),
})

export const clientRoutes = new Hono()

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
