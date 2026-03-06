import { z } from 'zod'
import {
  CLIENT_STATUSES,
  GOVT_ASSISTANCE_TYPES,
  PAYMENT_METHODS,
  SESSION_TYPES,
  STAFF_TYPES,
  USER_ROLES,
} from './constants.js'

export const userRoleSchema = z.enum(USER_ROLES)
export const staffTypeSchema = z.enum(STAFF_TYPES)
export const clientStatusSchema = z.enum(CLIENT_STATUSES)
export const sessionTypeSchema = z.enum(SESSION_TYPES)
export const paymentMethodSchema = z.enum(PAYMENT_METHODS)
export const govtAssistanceTypeSchema = z.enum(GOVT_ASSISTANCE_TYPES)

export const createClientSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  guardianName: z.string().min(1),
  guardianPhone: z.string().min(1),
})
