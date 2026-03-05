import { Hono } from 'hono'

export const authRoutes = new Hono()

authRoutes.post('/login', (c) => {
  return c.json({
    message: 'Auth scaffold ready. Better Auth integration is the next implementation step.',
  })
})

authRoutes.post('/logout', (c) => {
  return c.json({
    message: 'Logout endpoint scaffolded.',
  })
})

authRoutes.get('/me', (c) => {
  return c.json({
    user: null,
    message: 'Session lookup will be wired during the auth module phase.',
  })
})
