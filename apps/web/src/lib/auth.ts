import type { AuthUser, LoginCredentials } from '@crb/shared'

type SessionResponse = {
  user: AuthUser | null
}

type LoginResponse = {
  user: AuthUser
}

const defaultApiUrl = 'http://localhost:8787'

function getApiUrl() {
  return (import.meta.env.VITE_API_URL ?? defaultApiUrl).replace(/\/$/, '')
}

async function parseResponse<T>(response: Response) {
  const data = (await response.json().catch(() => null)) as T | { error?: string } | null

  if (!response.ok) {
    const message = data && typeof data === 'object' && 'error' in data ? data.error : null
    throw new Error(message ?? 'Unable to complete the request')
  }

  return data as T
}

export async function fetchCurrentSession() {
  const response = await fetch(`${getApiUrl()}/api/auth/me`, {
    credentials: 'include',
  })

  return parseResponse<SessionResponse>(response)
}

export async function login(credentials: LoginCredentials) {
  const response = await fetch(`${getApiUrl()}/api/auth/login`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  })

  return parseResponse<LoginResponse>(response)
}

export async function logout() {
  const response = await fetch(`${getApiUrl()}/api/auth/logout`, {
    method: 'POST',
    credentials: 'include',
  })

  return parseResponse<{ success: boolean }>(response)
}