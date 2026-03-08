import { authUserSchema } from '@crb/shared'
import type { Context } from 'hono'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import { eq } from 'drizzle-orm'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { z } from 'zod'
import { getDb } from './db/client.js'
import { users } from './db/schema.js'

const sessionCookieName = 'crb_session'
const sessionLifetimeSeconds = 60 * 60 * 12

const sessionPayloadSchema = z.object({
  userId: z.string().uuid(),
})

function getSessionSecret() {
  const secret = process.env.AUTH_SESSION_SECRET ?? process.env.BETTER_AUTH_SECRET

  if (!secret || secret === 'replace-with-a-long-secret') {
    throw new Error('A valid auth session secret is required')
  }

  return secret
}

function signValue(value: string) {
  return createHmac('sha256', getSessionSecret()).update(value).digest('base64url')
}

function isEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left)
  const rightBuffer = Buffer.from(right)

  if (leftBuffer.length !== rightBuffer.length) {
    return false
  }

  return timingSafeEqual(leftBuffer, rightBuffer)
}

function encodeSession(userId: string) {
  const payload = Buffer.from(JSON.stringify({ userId }), 'utf8').toString('base64url')
  const signature = signValue(payload)

  return `${payload}.${signature}`
}

function decodeSession(token: string | undefined) {
  if (!token) {
    return null
  }

  const [payload, signature] = token.split('.')
  if (!payload || !signature) {
    return null
  }

  const expectedSignature = signValue(payload)
  if (!isEqual(signature, expectedSignature)) {
    return null
  }

  let decodedPayload: unknown

  try {
    decodedPayload = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
  } catch {
    return null
  }

  const parsedPayload = sessionPayloadSchema.safeParse(decodedPayload)

  if (!parsedPayload.success) {
    return null
  }

  return parsedPayload.data
}

function toAuthUser(user: {
  id: string
  email: string
  fullName: string
  role: string
}) {
  const parsed = authUserSchema.safeParse(user)
  return parsed.success ? parsed.data : null
}

export async function findUserByEmail(email: string) {
  const db = getDb()
  const [user] = await db
    .select({
      id: users.id,
      email: users.email,
      fullName: users.fullName,
      role: users.role,
      passwordHash: users.passwordHash,
      isActive: users.isActive,
    })
    .from(users)
    .where(eq(users.email, email))
    .limit(1)

  return user ?? null
}

export async function getAuthenticatedUser(c: Context) {
  const token = getCookie(c, sessionCookieName)
  const session = decodeSession(token)

  if (!session) {
    if (token) {
      clearSession(c)
    }

    return null
  }

  const db = getDb()
  const [user] = await db
    .select({
      id: users.id,
      email: users.email,
      fullName: users.fullName,
      role: users.role,
      isActive: users.isActive,
    })
    .from(users)
    .where(eq(users.id, session.userId))
    .limit(1)

  if (!user || !user.isActive) {
    clearSession(c)
    return null
  }

  const authUser = toAuthUser(user)
  if (!authUser) {
    clearSession(c)
    return null
  }

  return authUser
}

export function createSession(c: Context, userId: string) {
  setCookie(c, sessionCookieName, encodeSession(userId), {
    httpOnly: true,
    maxAge: sessionLifetimeSeconds,
    path: '/',
    sameSite: 'Lax',
    secure: process.env.NODE_ENV === 'production',
  })
}

export function clearSession(c: Context) {
  deleteCookie(c, sessionCookieName, {
    path: '/',
    sameSite: 'Lax',
    secure: process.env.NODE_ENV === 'production',
  })
}