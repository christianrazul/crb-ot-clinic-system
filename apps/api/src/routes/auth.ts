import { loginCredentialsSchema } from '@crb/shared'
import { Hono } from 'hono'
import { verifyPassword } from '../auth-password.js'
import {
  clearSession,
  createSession,
  findUserByEmail,
  getAuthenticatedUser,
} from '../auth-session.js'

export const authRoutes = new Hono()

authRoutes.post('/login', async (c) => {
  const payload = await c.req.json().catch(() => null)
  const parsed = loginCredentialsSchema.safeParse(payload)

  if (!parsed.success) {
    return c.json(
      {
        error: 'Validation failed',
        issues: parsed.error.issues,
      },
      400,
    )
  }

  const email = parsed.data.email.toLowerCase()

  const user = await findUserByEmail(email)
  if (!user || !user.isActive || !verifyPassword(parsed.data.password, user.passwordHash)) {
    clearSession(c)

    return c.json(
      {
        error: 'Invalid email or password',
      },
      401,
    )
  }

  try {
    createSession(c, user.id)
  } catch {
    return c.json(
      {
        error: 'Authentication service is not configured',
      },
      500,
    )
  }

  return c.json({
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    },
  })
})

authRoutes.post('/logout', (c) => {
  clearSession(c)

  return c.json({
    success: true,
  })
})

authRoutes.get('/me', async (c) => {
  const user = await getAuthenticatedUser(c)

  return c.json({
    user,
  })
})
