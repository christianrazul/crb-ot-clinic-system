import type { UserRole } from '@crb/shared'
import type { MiddlewareHandler } from 'hono'
import { getAuthenticatedUser } from './auth-session.js'

export function requireRoles(allowedRoles: UserRole[]): MiddlewareHandler {
  return async (c, next) => {
    const user = await getAuthenticatedUser(c)

    if (!user) {
      return c.json(
        {
          error: 'Authentication required',
        },
        401,
      )
    }

    if (!allowedRoles.includes(user.role)) {
      return c.json(
        {
          error: 'Forbidden',
        },
        403,
      )
    }

    await next()
  }
}