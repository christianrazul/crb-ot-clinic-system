export const USER_ROLES = ['owner', 'secretary', 'therapist'] as const

export const STAFF_TYPES = [
  'ot',
  'ot_aide',
  'st',
  'sped_teacher',
  'secretary',
  'owner',
] as const

export const CLIENT_STATUSES = [
  'inquiry',
  'evaluation_scheduled',
  'evaluation_complete',
  'active',
  'inactive',
  'discharged',
] as const

export const SESSION_TYPES = [
  'ot_regular',
  'ot_makeup',
  'ot_evaluation',
  'sped_tutorial',
  'st_regular',
] as const

export const PAYMENT_METHODS = [
  'cash',
  'gcash',
  'bank_transfer',
  'govt_assistance',
] as const

export const GOVT_ASSISTANCE_TYPES = ['dswd', 'cswdo'] as const
