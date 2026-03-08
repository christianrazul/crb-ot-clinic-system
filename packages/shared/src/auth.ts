import { z } from 'zod'
import { userRoleSchema } from './validation.js'

export const loginCredentialsSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
})

export const authUserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  fullName: z.string().min(1),
  role: userRoleSchema,
})

export type LoginCredentials = z.infer<typeof loginCredentialsSchema>
export type AuthUser = z.infer<typeof authUserSchema>