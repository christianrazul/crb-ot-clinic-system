import type {
  CLIENT_STATUSES,
  GOVT_ASSISTANCE_TYPES,
  PAYMENT_METHODS,
  SESSION_TYPES,
  STAFF_TYPES,
  USER_ROLES,
} from './constants.js'

export type UserRole = (typeof USER_ROLES)[number]
export type StaffType = (typeof STAFF_TYPES)[number]
export type ClientStatus = (typeof CLIENT_STATUSES)[number]
export type SessionType = (typeof SESSION_TYPES)[number]
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]
export type GovtAssistanceType = (typeof GOVT_ASSISTANCE_TYPES)[number]
